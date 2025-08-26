class TaskValidator {
  static validate(data) {
    const { title, desc } = data;

    if (!title || typeof title !== "string" || title.trim() === "") {
      return {
        isValid: false,
        error: "Title is required and must be a non-empty string.",
      };
    }

    if (!desc || typeof desc !== "string" || desc.trim() === "") {
      return {
        isValid: false,
        error: "desc is required and must be a non-empty string.",
      };
    }

    return {
      isValid: true,
      error: null,
    };
  }
}

module.exports = TaskValidator;
