const tools = [
  {
    type: "function" as const,
    name: "get_locations",
    description:
      "Get exact station location and station ID for a given journey query.",
    parameters: {
      type: "object",
      properties: {
        fuzzyLocationQuery: {
          type: "string",
          description:
            "A single location name (departure or destination) of the journey. e.g. 'marienplatz' or 'münchen'",
        },
      },
      required: ["fuzzyLocationQuery"],
      additionalProperties: false,
    },
    strict: true,
  },
];

export default tools;
