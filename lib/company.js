// All company facts live here. Change a value once and it updates everywhere.
// Company details from the supplied legacy website.

export const company = {
  name: "Tony G. Adegua L.T.D.",
  slogan: "Making Quality our Priority", // from the company logo

  phoneDisplay: "+234 813 061 5142",
  phoneLink: "+2348130615142",

  whatsapp: "2348130615142", // set to "" to remove every WhatsApp button

  email: "TonyG.adegua@hotmail.com",
  email2: "TonyGadegua@mail.com",

  address: {
    street: "39 Olurin Street, Off Coca Cola Road",
    area: "Oju-Ore Otta, Ogun State",
    country: "Nigeria",
  },

  hours: "Monday to Saturday, 9am to 5pm", // used by the "open now" light
  officeTime: "Monday to Friday, 9am to 6pm",

  experience: 13, // years, shown as "13+"
};

export const fullAddress = `${company.address.street}, ${company.address.area}, ${company.address.country}`;

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

export const whatsappUrl = (text) =>
  company.whatsapp
    ? `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`
    : "";

export const mailUrl = (subject = "", body = "") => {
  const query = [subject && `subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`]
    .filter(Boolean)
    .join("&");
  return `mailto:${company.email}${query ? `?${query}` : ""}`;
};
