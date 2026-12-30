import {
  BUDGET_OPTIONS,
  PREFERRED_CONTACT_METHODS,
  SERVICE_OPTIONS,
} from "../knowledge/therasKnowledge.js";

const DEFAULT_WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function validateEnquiry(raw) {
  const data = raw && typeof raw === "object" ? raw : {};

  const name = cleanString(data.name, 81);
  if (name.length < 2 || name.length > 80) {
    return { valid: false, error: "Please provide the visitor's full name (2–80 characters)." };
  }

  const email = cleanString(data.email, 255);
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { valid: false, error: "Please provide a valid email address for the reply." };
  }

  const phone = cleanString(data.phone, 31);
  if (phone.length > 30) {
    return { valid: false, error: "Please keep the phone number under 30 characters." };
  }

  const company = cleanString(data.company, 101);
  if (company.length > 100) {
    return { valid: false, error: "Please keep the company name under 100 characters." };
  }

  const service = cleanString(data.service, 80);
  if (!SERVICE_OPTIONS.includes(service)) {
    return {
      valid: false,
      error: `Please choose a valid service: ${SERVICE_OPTIONS.join(", ")}.`,
    };
  }

  const budget =
    data.budget === undefined || data.budget === null || data.budget === ""
      ? "Not provided"
      : cleanString(data.budget, 80);
  if (!BUDGET_OPTIONS.includes(budget)) {
    return {
      valid: false,
      error: `Please choose a valid budget band or use "Not provided".`,
    };
  }

  const preferred = cleanString(data.preferred, 30);
  if (!PREFERRED_CONTACT_METHODS.includes(preferred)) {
    return {
      valid: false,
      error: `Preferred contact must be one of: ${PREFERRED_CONTACT_METHODS.join(", ")}.`,
    };
  }

  const message = cleanString(data.message, 2001);
  if (message.length < 20 || message.length > 2000) {
    return {
      valid: false,
      error: "Please provide a project description between 20 and 2,000 characters.",
    };
  }

  if (data.consent !== true) {
    return {
      valid: false,
      error: "The visitor must explicitly confirm they want the enquiry sent before submitting.",
    };
  }

  return {
    valid: true,
    data: {
      name,
      email,
      phone,
      company,
      service,
      budget,
      preferred,
      message,
      consent: true,
    },
  };
}

/**
 * Sends a confirmed chatbot enquiry through the website's existing Web3Forms
 * delivery. Returns a plain tool result so the assistant can report facts
 * accurately: it must never claim success unless `success: true` is returned.
 */
export async function submitEnquiry(raw) {
  const validation = validateEnquiry(raw);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    console.error("[lead] WEB3FORMS_ACCESS_KEY is not configured; enquiry not sent.");
    return {
      success: false,
      error:
        "Enquiry delivery is not available right now. Tell the visitor it was not sent and share WhatsApp, email and /contact instead.",
    };
  }

  const data = validation.data;
  const endpoint =
    process.env.WEB3FORMS_ENDPOINT?.trim() || DEFAULT_WEB3FORMS_ENDPOINT;

  const formData = new FormData();
  formData.append("access_key", accessKey);
  formData.append(
    "subject",
    `New chatbot enquiry from ${data.name} — ${data.service}`,
  );
  formData.append("from_name", "The RAS website chatbot");
  formData.append("name", data.name);
  formData.append("email", data.email);
  formData.append("phone", data.phone || "Not provided");
  formData.append("company", data.company || "Not provided");
  formData.append("service", data.service);
  formData.append("budget", data.budget);
  formData.append("preferred", data.preferred);
  formData.append("message", data.message);
  formData.append("consent", "Yes");
  formData.append("source", "The RAS AI Assistant");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body: formData,
      signal: AbortSignal.timeout(12000),
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok || payload?.success !== true) {
      console.error("[lead] Web3Forms rejected the chatbot enquiry.", {
        status: response.status,
        providerSuccess: payload?.success === true,
      });
      return {
        success: false,
        error:
          "The enquiry could not be sent right now. Tell the visitor it was not sent and offer WhatsApp, email or the contact page instead.",
      };
    }

    return { success: true };
  } catch (error) {
    console.error("[lead] Web3Forms request failed.", {
      name: error?.name || "Error",
    });
    return {
      success: false,
      error:
        "The enquiry could not be sent right now. Tell the visitor it was not sent and offer WhatsApp, email or the contact page instead.",
    };
  }
}
