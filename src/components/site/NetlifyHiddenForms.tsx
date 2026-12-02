import { netlifyFormNames, quoteFormFields, quoteMultilineFields, quoteServiceKeys } from "@/lib/quote-form";

/** Hidden static copies of the three quote forms so Netlify detects every field, conditional ones included. */
export function NetlifyHiddenForms() {
  return (
    <>
      {quoteServiceKeys.map((service) => (
        <form key={service} name={netlifyFormNames[service]} method="POST" encType={service === "artes-graficas" ? "multipart/form-data" : undefined} data-netlify="true" netlify-honeypot="bot-field" hidden>
          <input type="hidden" name="form-name" value={netlifyFormNames[service]} />
          <input type="text" name="bot-field" />
          {quoteFormFields[service].map((field) =>
            field === "ficheiros" ? <input key={field} type="file" name={field} multiple />
              : quoteMultilineFields.has(field) ? <textarea key={field} name={field} />
                : <input key={field} type={field === "email" ? "email" : "text"} name={field} />,
          )}
        </form>
      ))}
    </>
  );
}
