export type Line = {
  id: string;
  label: string;
  cents: number;
};

export type Snapshot = {
  lines: Line[];
  totalCents: number;
  acceptedAt: string;
};

export type Quote = {
  id: string;
  freelancerName: string;
  clientName: string;
  contactName: string;
  synthetic: true;
  lines: Line[];
  accepted: Snapshot | null;
};

export type Slip = {
  lines: Line[];
  totalCents: number;
  acceptedAt: string | null;
  leaked: boolean;
};
