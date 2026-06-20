const userData = {
    // 1. BASIC DETAILS
    name: "Lucky",
    role: "Application lead",
    location: "Tirupati, India",
    email: "Lucky@gmail.com",
    profile_image_url: "https://in.pinterest.com/srishtimohanty7/mahendra-singh-dhoni/",

    // 2. THE AI BRAIN (THEORY)
    ai_knowledge_base: "I am an expert in providing cricket commentary, especially about dhoni who is our Indian player",

    // 3. SOCIAL LINKS
    social_links: {
        instagram: "https://instagram.com",
        youtube: "https://youtube.com",
        linkedin: "https://linkedin.com"
    },

    // 4. ATTACHMENTS
    attachments: [
        { name: "Download Pricing PDF", url: "#" },
        { name: "View Best Shots", url: "#" }
    ],

    // 5. AI AGENT INSTRUCTIONS (NEW)
    // This controls how your Widget talks to visitors
    ai_agent_instructions: {
        enabled: true,
        agent_name: "Lucky AI Agent",
        welcome_msg: "Hi! I handle Lucky's application. Ask me about dates or pricing.",
        system_prompt: "You are a helpful assistant for a application. Use the 'ai_knowledge_base' to answer questions. Be polite and professional."
    }
};
