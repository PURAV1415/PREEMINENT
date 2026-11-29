export function normalizeExamCode(exam: string): string {
  const normalized = exam.trim().toUpperCase().replace(/[-_\s]/g, "");
  if (normalized === "JEE" || normalized === "JEEMAIN") return "JEE_MAIN";
  if (normalized === "JEEADVANCED") return "JEE_ADVANCED";
  if (normalized === "MHTCET") return "MHT_CET";
  if (normalized === "NEET" || normalized === "NEETUG") return "NEET_UG";
  return exam.trim().toUpperCase();
}

export function getExamLabel(exam: string): string {
  switch (normalizeExamCode(exam)) {
    case "JEE_MAIN":
      return "JEE Main";
    case "JEE_ADVANCED":
      return "JEE Advanced";
    case "MHT_CET":
      return "MHT-CET";
    case "NEET_UG":
      return "NEET UG";
    default:
      return exam.replaceAll("_", " ");
  }
}
