/** The ten digits of an Indian mobile number typed any usual way ("+91 98663 21457"). */
export const mobileDigits = (value: string): string => {
  const d = value.replace(/\D/g, "");
  return d.length === 12 && d.startsWith("91") ? d.slice(2) : d;
};
