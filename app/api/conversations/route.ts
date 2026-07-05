import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Conversation } from "@/models/Conversation";

export async function GET() {
  try {
    await dbConnect();

    const docs = await Conversation.find({}).sort({ updatedAt: -1 });

    const summaries = docs.map((doc) => {
      const lastMessage =
        doc.messages.length > 0 ? doc.messages[doc.messages.length - 1] : null;
      return {
        id: doc._id.toString(),
        title: doc.title,
        personaId: doc.persona,
        lastMessagePreview: lastMessage ? lastMessage.content.slice(0, 60) : "",
        messageCount: doc.messages.length,
        createdAt: doc.createdAt ? doc.createdAt.toISOString() : new Date().toISOString(),
        updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : new Date().toISOString(),
      };
    });

    return NextResponse.json({ success: true, data: summaries });
  } catch (error) {
    console.error("GET /api/conversations failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch conversations",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { personaId, title } = body;

    if (!personaId) {
      return NextResponse.json(
        { success: false, error: "personaId is required" },
        { status: 400 }
      );
    }

    const doc = new Conversation({
      title: title ?? "New chat",
      persona: personaId,
      messages: [],
    });

    await doc.save();

    const conversation = {
      id: doc._id.toString(),
      title: doc.title,
      personaId: doc.persona,
      lastMessagePreview: "",
      messageCount: 0,
      createdAt: doc.createdAt ? doc.createdAt.toISOString() : new Date().toISOString(),
      updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : new Date().toISOString(),
      messages: [],
    };

    return NextResponse.json({ success: true, data: conversation });
  } catch (error) {
    console.error("POST /api/conversations failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to create conversation",
      },
      { status: 500 }
    );
  }
}
