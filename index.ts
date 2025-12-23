import OpenAI from "openai";
import type { ResponseInput } from "openai/resources/responses/responses.js";
import getWeather from "./functions/get-weather";
const client = new OpenAI();

const tools = [
  {
    type: "function" as const,
    name: "get_weather",
    description: "Get current temperature for a given location.",
    parameters: {
      type: "object",
      properties: {
        location: {
          type: "string",
          description: "City and country e.g. Bogotá, Colombia",
        },
      },
      required: ["location"],
      additionalProperties: false,
    },
    strict: true,
  },
];

let input: ResponseInput = [
  {
    type: "message" as const,
    role: "user" as const,
    content: "Whats the weather in bogota?",
  },
];

let response = await client.responses.create({
  model: "gpt-4o-mini",
  input: input,
  tools,
});

await processResponse(response);

console.log(response);

async function processResponse(response: OpenAI.Responses.Response) {
  for (const item of response.output) {
    if (item.type === "function_call") {
      if (item.name === "get_weather") {
        // Add the function_call to the input
        input.push({
          type: "function_call" as const,
          call_id: item.call_id,
          name: item.name,
          arguments: item.arguments,
        });

        // Execute the function and add the output
        const args = JSON.parse(item.arguments);
        const result = await getWeather(args.location);
        input.push({
          type: "function_call_output" as const,
          call_id: item.call_id,
          output: JSON.stringify({
            response: result,
          }),
        });
      }
    }
  }
}

console.log("Final input:");
console.log(JSON.stringify(input, null, 2));

response = await client.responses.create({
  model: "gpt-4o-mini",
  input: input,
  tools,
});

console.log(response);
