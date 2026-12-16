import { getServerSession } from "next-auth";

import Prompt from "@models/prompt";
import { authOptions } from "@utils/auth";
import { connectToDB } from "@utils/database";

export const GET = async (request, { params }) => {
    const { id } = await params;
    try {
        await connectToDB()

        const prompt = await Prompt.findById(id).populate("creator")
        if (!prompt) return new Response("Prompt Not Found", { status: 404 });

        return new Response(JSON.stringify(prompt), { status: 200 })

    } catch (error) {
        return new Response("Internal Server Error", { status: 500 });
    }
}

export const PATCH = async (request, { params }) => {
    const { id } = await params;
    const { prompt, tag } = await request.json();

    try {
        await connectToDB();

        const session = await getServerSession(authOptions);
        if (!session) return new Response("Sign in first", { status: 401 });

        // Find the existing prompt by ID
        const existingPrompt = await Prompt.findById(id);

        if (!existingPrompt) {
            return new Response("Prompt not found", { status: 404 });
        }
        if (existingPrompt.creator.toString() !== session.user.id) {
            return new Response("Not your prompt", { status: 403 });
        }

        // Update the prompt with new data
        existingPrompt.prompt = prompt;
        existingPrompt.tag = tag;

        await existingPrompt.save();

        return new Response("Successfully updated the Prompts", { status: 200 });
    } catch (error) {
        return new Response("Error Updating Prompt", { status: 500 });
    }
};

export const DELETE = async (request, { params }) => {
    const { id } = await params;
    try {
        await connectToDB();

        const session = await getServerSession(authOptions);
        if (!session) return new Response("Sign in first", { status: 401 });

        // Delete it only if it belongs to the signed-in user
        const deleted = await Prompt.findOneAndDelete({ _id: id, creator: session.user.id });
        if (!deleted) return new Response("Prompt not found", { status: 404 });

        return new Response("Prompt deleted successfully", { status: 200 });
    } catch (error) {
        return new Response("Error deleting prompt", { status: 500 });
    }
};