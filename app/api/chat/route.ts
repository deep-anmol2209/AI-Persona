import { NextResponse } from "next/server";
import mongoose from "mongoose";

import dbConnect from "@/lib/db";
import { Conversation } from "@/models/Conversation";
import { Persona } from "@/models/Persona";

import { geminiService } from "@/services/gemini-service";
import { buildSystemPrompt } from "@/services/prompt-builder";

export async function POST(request: Request) {
  try {
    await dbConnect();

    const { conversationId, personaId, content } = await request.json();

    if (!conversationId || !personaId || !content) {
      return NextResponse.json(
        {
          success: false,
          error: "conversationId, personaId and content are required.",
        },
        { status: 400 }
      );
    }

    if (
      !mongoose.Types.ObjectId.isValid(conversationId) ||
      !mongoose.Types.ObjectId.isValid(personaId)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid conversation or persona id.",
        },
        { status: 400 }
      );
    }

    const [conversation, persona] = await Promise.all([
      Conversation.findById(conversationId),
      Persona.findById(personaId),
    ]);

    if (!conversation) {
      return NextResponse.json(
        {
          success: false,
          error: "Conversation not found.",
        },
        { status: 404 }
      );
    }

    if (!persona) {
      return NextResponse.json(
        {
          success: false,
          error: "Persona not found.",
        },
        { status: 404 }
      );
    }

    const systemPrompt = buildSystemPrompt(persona);

    const messages = [
      {
        role: "system" as const,
        content: systemPrompt,
      },

      ...conversation.messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),

      {
        role: "user" as const,
        content,
      },
    ];

    const assistantReply = await geminiService.generateResponse(messages);

    conversation.messages.push(
      {
        role: "user",
        content,
        timestamp: new Date(),
      },
      {
        role: "assistant",
        content: assistantReply,
        timestamp: new Date(),
      }
    );

    if (conversation.title === "New chat") {
      conversation.title =
        content.length > 40 ? `${content.slice(0, 40)}...` : content;
    }

    await conversation.save();

    const assistantMessage =
      conversation.messages[conversation.messages.length - 1];

    return NextResponse.json({
      success: true,
      data: {
        id: `${conversation._id}_${conversation.messages.length - 1}`,
        conversationId: conversation._id.toString(),
        personaId: persona._id.toString(),
        role: "assistant",
        content: assistantMessage.content,
        status: "complete",
        createdAt: assistantMessage.timestamp.toISOString(),
      },
    });
  } catch (error) {
    console.error("POST /api/chat", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to process request.",
      },
      { status: 500 }
    );
  }
}