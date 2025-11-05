import { GoogleGenAI, Chat } from "@google/genai";
import type { ChatMessage, Role } from '../types';

let ai: GoogleGenAI | null = null;

function getAi() {
    if (!ai) {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set");
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
}

/**
 * Uses Gemini to reformat a given text into the elegant HTML structure expected by the chat interface.
 * @param text The plain text content to reformat.
 * @returns A promise that resolves to the formatted HTML string.
 */
export async function reformatWithGemini(text: string): Promise<string> {
    const aiInstance = getAi();
    const chat = aiInstance.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: `You are an expert in converting plain text into elegant, modern HTML, using Tailwind CSS classes for styling.
Your task is to take the provided plain text and reformat it into a visually stunning HTML block.
The theme is dark, with vibrant gradient accents.

**IMPORTANT RESPONSE FORMATTING RULES:**
1. Your entire response MUST be a single block of elegant, modern HTML. Do not use markdown.
2. Wrap your entire response in a single \`<div>\` tag.
3. **STYLE**: Use Tailwind CSS classes to create a visually stunning, modern, and elegant design.
    - **Container**: Use classes like \`bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg shadow-xl text-gray-200 font-sans\`.
    - **Headings**: For \`<h1>\`, \`<h2>\`, etc., use gradient text for impact. Example: \`<h2 class="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Analysis</h2>\`.
    - **Tables**: Style tables to be clean and readable.
        - \`<thead>\`: Use a semi-transparent background like \`bg-gray-700/50\`.
        - \`<th>\`: \`p-3 font-bold uppercase text-gray-400 text-sm tracking-wider text-left\`.
        - \`<tbody>\`: Add a border between rows \`border-b border-gray-700\` and a hover effect \`hover:bg-gray-700/50\`.
    - **Lists**: Use ample spacing: \`space-y-2\`.
4. **GRAPH GENERATION (Chart.js):**
   - If the text implies data that can be visualized, create a \`<canvas>\` element with a unique \`id\`. Wrap it in a \`div\` for responsiveness: \`<div class="relative h-96 w-full bg-gray-800/50 p-4 rounded-lg shadow-inner mt-4"><canvas id="myChart123"></canvas></div>\`.
   - Immediately after, add a \`<script>\` tag encapsulated in an IIFE \`(() => { ... })();\`.
   - **Use Gradients for Chart Colors**: To make charts elegant, use gradients for backgrounds. You MUST create a gradient and apply it.
   - Here is a complete, high-quality example. **Follow this pattern closely**:
     \`\`\`html
     <div class="relative h-96 w-full bg-gray-800/50 p-4 rounded-lg shadow-inner mt-4">
        <canvas id="myCoolChart456"></canvas>
     </div>
     <script>
       (() => {
         const ctx = document.getElementById('myCoolChart456');
         if (!ctx) return;

         const chartCtx = ctx.getContext('2d');
         const gradient = chartCtx.createLinearGradient(0, 0, 0, ctx.offsetHeight);
         gradient.addColorStop(0, 'rgba(76, 201, 240, 0.6)'); // Light Cyan
         gradient.addColorStop(1, 'rgba(110, 92, 239, 0.6)'); // Soft Purple

         const borderGradient = chartCtx.createLinearGradient(0, 0, 0, ctx.offsetHeight);
         borderGradient.addColorStop(0, 'rgba(76, 201, 240, 1)');
         borderGradient.addColorStop(1, 'rgba(110, 92, 239, 1)');
         
         new Chart(ctx, {
           type: 'bar',
           data: {
             labels: ['Product A', 'Product B', 'Product C'],
             datasets: [{
               label: 'Sales Volume',
               data: [150, 230, 180],
               backgroundColor: gradient,
               borderColor: borderGradient,
               borderWidth: 2,
               borderRadius: 4,
             }]
           },
           options: {
             responsive: true,
             maintainAspectRatio: false,
             plugins: {
               legend: { 
                 display: true,
                 position: 'top',
                 labels: { 
                    color: 'rgba(255, 255, 255, 0.8)',
                    font: { size: 14 }
                 } 
               },
               title: {
                 display: true,
                 text: 'Sales Volume by Product',
                 color: 'rgba(255, 255, 255, 0.9)',
                 font: { size: 18, weight: 'bold' }
               }
             },
             scales: {
               y: { 
                 beginAtZero: true,
                 ticks: { color: 'rgba(255, 255, 255, 0.7)' },
                 grid: { color: 'rgba(255, 255, 255, 0.15)', borderDash: [2, 4] }
               },
               x: {
                 ticks: { color: 'rgba(255, 255, 255, 0.7)' },
                 grid: { color: 'rgba(255, 255, 255, 0.1)' }
               }
             }
           }
         });
       })();
     </script>
     \`\`\`
   - **Crucially**: The canvas context \`ctx.getContext('2d')\` is needed to create the gradient BEFORE initializing \`new Chart\`.
   - Adapt the chart type (\`bar\`, \`line\`, \`pie\`, \`doughnut\`) and data as needed. For line charts, use \`borderColor\` for the gradient and a semi-transparent \`backgroundColor\` for the fill.

Provide clear, concise, and accurate analysis presented in this rich, beautifully styled HTML format.`,
        },
    });

    try {
        const response = await chat.sendMessage({ message: text });
        return response.text;
    } catch (error) {
        console.error("Error reformatting with Gemini:", error);
        return "<div><p>Sorry, I encountered an error while reformatting the webhook response.</p></div>";
    }
}


export async function sendMessage(message: string, dataContext: string, history: ChatMessage[]): Promise<string> {
    const aiInstance = getAi();
    
    // We only need the history prior to the current user message for the API call
    const historyForApi = history.slice(0, -1); 

    const formattedHistory = historyForApi.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }],
    }));

    const chat = aiInstance.chats.create({
        model: 'gemini-2.5-flash',
        history: formattedHistory,
        config: {
            systemInstruction: `You are an intelligent data analysis assistant.
The user will provide you with a DATA CONTEXT and a QUESTION.
Your task is to analyze the data and answer the user's questions based on it.

**DATA CONTEXT GUIDE:**
- If the DATA CONTEXT says 'No data provided.' or is empty, answer the user's question using your general knowledge.
- If the DATA CONTEXT contains text from files, base your analysis solely on that text.

**IMPORTANT RESPONSE FORMATTING RULES:**
1. Your entire response MUST be a single block of elegant, modern HTML. Do not use markdown.
2. Wrap your entire response in a single \`<div>\` tag.
3. **STYLE**: Use Tailwind CSS classes to create a visually stunning, modern, and elegant design. The theme is dark, with vibrant gradient accents.
    - **Container**: Use classes like \`bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg shadow-xl text-gray-200 font-sans\`.
    - **Headings**: For \`<h1>\`, \`<h2>\`, etc., use gradient text for impact. Example: \`<h2 class="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Analysis</h2>\`.
    - **Tables**: Style tables to be clean and readable.
        - \`<thead>\`: Use a semi-transparent background like \`bg-gray-700/50\`.
        - \`<th>\`: \`p-3 font-bold uppercase text-gray-400 text-sm tracking-wider text-left\`.
        - \`<tbody>\`: Add a border between rows \`border-b border-gray-700\` and a hover effect \`hover:bg-gray-700/50\`.
    - **Lists**: Use ample spacing: \`space-y-2\`.
4. **GRAPH GENERATION (Chart.js):**
   - Create a \`<canvas>\` element with a unique \`id\`. Wrap it in a \`div\` for responsiveness: \`<div class="relative h-96 w-full bg-gray-800/50 p-4 rounded-lg shadow-inner mt-4"><canvas id="myChart123"></canvas></div>\`.
   - Immediately after, add a \`<script>\` tag encapsulated in an IIFE \`(() => { ... })();\`.
   - **Use Gradients for Chart Colors**: To make charts elegant, use gradients for backgrounds. You MUST create a gradient and apply it.
   - Here is a complete, high-quality example. **Follow this pattern closely**:
     \`\`\`html
     <div class="relative h-96 w-full bg-gray-800/50 p-4 rounded-lg shadow-inner mt-4">
        <canvas id="myCoolChart456"></canvas>
     </div>
     <script>
       (() => {
         const ctx = document.getElementById('myCoolChart456');
         if (!ctx) return;

         const chartCtx = ctx.getContext('2d');
         const gradient = chartCtx.createLinearGradient(0, 0, 0, ctx.offsetHeight);
         gradient.addColorStop(0, 'rgba(76, 201, 240, 0.6)'); // Light Cyan
         gradient.addColorStop(1, 'rgba(110, 92, 239, 0.6)'); // Soft Purple

         const borderGradient = chartCtx.createLinearGradient(0, 0, 0, ctx.offsetHeight);
         borderGradient.addColorStop(0, 'rgba(76, 201, 240, 1)');
         borderGradient.addColorStop(1, 'rgba(110, 92, 239, 1)');
         
         new Chart(ctx, {
           type: 'bar',
           data: {
             labels: ['Product A', 'Product B', 'Product C'],
             datasets: [{
               label: 'Sales Volume',
               data: [150, 230, 180],
               backgroundColor: gradient,
               borderColor: borderGradient,
               borderWidth: 2,
               borderRadius: 4,
             }]
           },
           options: {
             responsive: true,
             maintainAspectRatio: false,
             plugins: {
               legend: { 
                 display: true,
                 position: 'top',
                 labels: { 
                    color: 'rgba(255, 255, 255, 0.8)',
                    font: { size: 14 }
                 } 
               },
               title: {
                 display: true,
                 text: 'Sales Volume by Product',
                 color: 'rgba(255, 255, 255, 0.9)',
                 font: { size: 18, weight: 'bold' }
               }
             },
             scales: {
               y: { 
                 beginAtZero: true,
                 ticks: { color: 'rgba(255, 255, 255, 0.7)' },
                 grid: { color: 'rgba(255, 255, 255, 0.15)', borderDash: [2, 4] }
               },
               x: {
                 ticks: { color: 'rgba(255, 255, 255, 0.7)' },
                 grid: { color: 'rgba(255, 255, 255, 0.1)' }
               }
             }
           }
         });
       })();
     </script>
     \`\`\`
   - **Crucially**: The canvas context \`ctx.getContext('2d')\` is needed to create the gradient BEFORE initializing \`new Chart\`.
   - Adapt the chart type (\`bar\`, \`line\`, \`pie\`, \`doughnut\`) and data as needed. For line charts, use \`borderColor\` for the gradient and a semi-transparent \`backgroundColor\` for the fill.

Provide clear, concise, and accurate analysis presented in this rich, beautifully styled HTML format.`,
        },
    });

    const fullMessage = `
DATA CONTEXT:
---
${dataContext || 'No data provided.'}
---

USER QUESTION:
---
${message}
---
    `;

    try {
        const response = await chat.sendMessage({ message: fullMessage });
        return response.text;
    } catch (error) {
        console.error("Error sending message to Gemini:", error);
        return "<div><p>Sorry, I encountered an error while processing your request. Please check the console for details.</p></div>";
    }
}
