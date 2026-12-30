import { bindEnquiryForm } from "./enquiry-form.js";

const audit = new URLSearchParams(location.search).get("audit");
const message = document.querySelector("#contact-form textarea[name=message]");
if (message && ["Essential", "Professional", "Premium"].includes(audit)) {
  document.querySelector("main h1").textContent = audit + " AI Search Audit";
  document.querySelector("main .lead").textContent =
    "Include your website address, main service and target area. We’ll confirm pricing and availability before any work begins.";
  if (!message.value) message.value = "I’m interested in the " + audit + " AI Search Audit. My website is ";
}

bindEnquiryForm(
  document.querySelector("#contact-form"),
  document.querySelector("#form-status"),
  "/api/contact",
);
