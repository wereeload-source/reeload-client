export type JobValues = {
  client: string;
  phone: string;
  whatsapp: string;
  city: string;
  area: string;
  date: string;
  start: string;
  end: string;
  address: string;
  maps_url: string;
  onsite_name: string;
  onsite_phone: string;
  brief: string;
  amount: string;
};

export type SetValues = (patch: Partial<JobValues>) => void;

export const EMPTY_JOB: JobValues = {
  client: "",
  phone: "",
  whatsapp: "",
  city: "Hyderabad",
  area: "",
  date: "",
  start: "",
  end: "",
  address: "",
  maps_url: "",
  onsite_name: "",
  onsite_phone: "",
  brief: "",
  amount: "",
};
