/**
 * Error thrown when a required environment variable is not present or is an empty string.
 */
export class NoRequiredEnvVariableError extends Error {
    constructor(envVarName: string) {
        super(`${envVarName} is required in environment variables`, {
            cause: "Invalid environment configuration",
        });
        this.name = "NoRequiredEnvVariableError";
    }
}

/**
 * Error thrown when an environment variable value does not match the expected type/schema.
 */
export class InvalidEnvVariableTypeError extends Error {
    /**
     * @param envVarName - the environment variable name (key)
     * @param input - the raw string input that was parsed (or `undefined`)
     * @param errors - list of human-friendly error messages (from Zod `treeifyError`)
     */
    constructor(envVarName: string | number | symbol, input: string | number | undefined, errors: string[]) {
        super(`Invalid environment variable "${String(envVarName)}" with value "${String(input)}": ` + String(errors), {
            cause: "Invalid environment configuration",
        });
        this.name = "InvalidEnvVariableTypeError";
    }
}
