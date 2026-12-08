export function describeContactSubmissionResult(options) {
    if (options.destinationConfigured) {
        return "Thank you. Your message has been submitted.";
    }
    return "Thank you. We noted your message. It is saved here until a delivery option is configured.";
}
