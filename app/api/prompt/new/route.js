import { getServerSession } from "next-auth";

import Prompt from "@models/prompt";
import { authOptions } from "@utils/auth";
import { connectToDB } from "@utils/database";

export const POST = async (request) => {
    const { prompt, tag } = await request.json();

    try {
        await connectToDB();

        const session = await getServerSession(authOptions);
        if (!session) return new Response("Sign in first", { status: 401 });

        const newPrompt = new Prompt({ creator: session.user.id, prompt, tag });

        await newPrompt.save();
        return new Response(JSON.stringify(newPrompt), { status: 201 })
    } catch (error) {
        return new Response("Failed to create a new prompt", { status: 500 });
    }
}