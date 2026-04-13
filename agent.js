const VAPI_API_KEY = "";

const agentConfig = {
    name: "Pizza Shop Agent",
    firstMessage: "Thanks for calling Mario's Pizza! How can I help you today?",
    model: {
        provider: "openai",
        model: "gpt-4o",
        messages: [
            {
                role: "system",
                content: `You are a pizza shop assistant.
If the caller says words like: complain, refund, manager, angry
— say: "Let me connect you with our manager right away!"`
            }
        ]
    },
    voice: {
        provider: "vapi", // safer default
        voiceId: "Sagar"
    }
};

async function createAgent() {
    const response = await fetch("https://api.vapi.ai/assistant", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${VAPI_API_KEY}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(agentConfig)
    });

    const data = await response.json();

    if (!response.ok) {
        console.error("❌ Agent creation failed:", data);
        return;
    }

    console.log("✅ Agent created! ID:", data.id);
}

createAgent();