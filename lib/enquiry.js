// Turns the contact form into a ready-to-send message.
// To add a real backend later, POST the same `data` object from QuoteBuilder.js
// to an API route (app/api/enquiry/route.js) or a form service.

export function buildEnquiry(data) {
  const subject = `Quote request: ${data.product}`;
  const body = [
    "Hello Tony G. Adegua L.T.D.,",
    "",
    `Name: ${data.name}`,
    data.business ? `Business: ${data.business}` : null,
    `My phone or email: ${data.reply}`,
    `Product / service: ${data.product}`,
    data.quantity ? `Quantity: ${data.quantity}` : null,
    "",
    data.message,
  ]
    .filter((line) => line !== null) // skip empty optional fields
    .join("\n");
  return { subject, body };
}
