import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "@/lib/db";
import { Conversation } from "@/models/Conversation";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Conversation not found" },
        { status: 404 }
      );
    }

    const doc = await Conversation.findById(id);
    if (!doc) {
      return NextResponse.json(
        { success: false, error: "Conversation not found" },
        { status: 404 }
      );
    }

    const lastMessage =
      doc.messages.length > 0 ? doc.messages[doc.messages.length - 1] : null;

    const conversation = {
      id: doc._id.toString(),
      title: doc.title,
      personaId: doc.persona,
      lastMessagePreview: lastMessage ? lastMessage.content.slice(0, 60) : "",
      messageCount: doc.messages.length,
      createdAt: doc.createdAt ? doc.createdAt.toISOString() : new Date().toISOString(),
      updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : new Date().toISOString(),
      messages: doc.messages.map((m, idx) => ({
        id: `${doc._id}_msg_${idx}`,
        conversationId: doc._id.toString(),
        role: m.role,
        content: m.content,
        status: "complete",
        createdAt: m.timestamp ? m.timestamp.toISOString() : new Date().toISOString(),
      })),
    };

    return NextResponse.json({ success: true, data: conversation });
  } catch (error) {
    console.error("GET /api/conversation/[id] failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch conversation",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Conversation not found" },
        { status: 404 }
      );
    }

    const doc = await Conversation.findByIdAndDelete(id);
    if (!doc) {
      return NextResponse.json(
        { success: false, error: "Conversation not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: { id } });
  } catch (error) {
    console.error("DELETE /api/conversation/[id] failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to delete conversation",
      },
      { status: 500 }
    );
  }
}
