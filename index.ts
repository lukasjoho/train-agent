import OpenAI from "openai";
import type { ResponseInput } from "openai/resources/responses/responses.js";
import { getLocations } from "./functions/get-locations";
import tools from "./tools";

const client = new OpenAI();

let messages: ResponseInput = [
  {
    role: "user",
    content: "What options do I have from munich to berlin?",
  },
];

console.log("Input:", messages);

while (true) {
  let response = await client.responses.create({
    model: "gpt-4o-mini",
    input: messages,
    tools,
  });
  console.log("Model Response:", response);
  const output = response.output;

  messages.push(...output);

  const hasToolCalls = output.some((item) => item.type === "function_call");
  if (hasToolCalls) {
    for (const item of output) {
      if (item.type === "function_call") {
        // Then execute the function
        const result = await callFunction(
          item.name,
          JSON.parse(item.arguments)
        );
        console.log("Tool Result:", result);

        // Finally, add the function_call_output
        messages.push({
          type: "function_call_output",
          call_id: item.call_id,
          output: JSON.stringify(result),
        });
      }
    }
  } else {
    console.log("Model final response:", response.output_text);
    break;
  }
}

async function callFunction(name: string, args: any) {
  if (name === "get_locations") {
    return getLocations(args.fuzzyLocationQuery);
  }
}
