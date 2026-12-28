const noComments = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: {
      noComment:
        "No comments: they go stale and excuse workarounds. Delete it and use clear names and self-documenting code instead.",
    },
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          context.report({ loc: comment.loc, messageId: "noComment" });
        }
      },
    };
  },
};

export default noComments;
