import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Persona } from "@/models/Persona";
import { PERSONAS } from "@/constants/persona";

export async function GET() {
  try {
    await dbConnect();

    // Seed database if empty
    const count = await Persona.countDocuments();
    if (count === 0) {
      const seedData = PERSONAS.map((p) => ({
        _id: p.id,
        name: p.name,
        tagline: p.tagline,
        description: p.description,
        avatar: p.avatarUrl,
        accentColor: p.accentColor,
        category: p.category,
        isDefault: p.isDefault || false,
        examples: p.examples.map((ex) => ({
          user: ex.user,
          assistant: ex.assistant,
          title: ex.title,
          context: ex.context,
          tags: ex.tags,
        })),
      }));
      await Persona.insertMany(seedData);
    }

    const docs = await Persona.find({});

    const list = docs.map((doc) => ({
      id: doc._id,
      name: doc.name,
      tagline: doc.tagline,
      description: doc.description,
      avatarUrl: doc.avatarUrl,
      accentColor: doc.accentColor,
      category: doc.category,
      isDefault: doc.isDefault,
      examples: doc.examples,
    }));

    return NextResponse.json({ success: true, data: list });
  } catch (error) {
    console.error("GET /api/personas failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch personas",
      },
      { status: 500 }
    );
  }
}
