export type ProfileRow = {
  id: string;
  email: string | null;
  display_name: string | null;
  role: "user" | "admin";
  created_at: string;
};

export type PublicationRow = {
  id: string;
  title: string;
  body: string;
  video_url: string | null;
  author_id: string | null;
  created_at: string;
};

export type PublicationLikeRow = {
  publication_id: string;
  user_id: string;
  created_at: string;
};

export type EventRow = {
  id: string;
  title: string;
  description: string | null;
  start_time: string;
  end_time: string;
  created_by: string | null;
  created_at: string;
};

export type AppointmentSlotRow = {
  id: string;
  start_time: string;
  end_time: string;
  created_by: string | null;
  booked_by: string | null;
  booked_at: string | null;
  notes: string | null;
  created_at: string;
};

export type SubscriberRow = {
  user_id: string;
  created_at: string;
};

type NoRelationships = { Relationships: [] };

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: ProfileRow;
        Insert: Partial<ProfileRow> & { id: string };
        Update: Partial<ProfileRow>;
      } & NoRelationships;
      publications: {
        Row: PublicationRow;
        Insert: Partial<PublicationRow> & { title: string; body: string };
        Update: Partial<PublicationRow>;
      } & NoRelationships;
      publication_likes: {
        Row: PublicationLikeRow;
        Insert: Pick<PublicationLikeRow, "publication_id" | "user_id">;
        Update: Partial<PublicationLikeRow>;
      } & NoRelationships;
      events: {
        Row: EventRow;
        Insert: Partial<EventRow> & { title: string; start_time: string; end_time: string };
        Update: Partial<EventRow>;
      } & NoRelationships;
      appointment_slots: {
        Row: AppointmentSlotRow;
        Insert: Partial<AppointmentSlotRow> & { start_time: string; end_time: string };
        Update: Partial<AppointmentSlotRow>;
      } & NoRelationships;
      subscribers: {
        Row: SubscriberRow;
        Insert: Pick<SubscriberRow, "user_id">;
        Update: Partial<SubscriberRow>;
      } & NoRelationships;
    };
    Views: Record<string, never>;
    Functions: {
      claim_slot: {
        Args: { slot_id: string; p_notes?: string | null };
        Returns: AppointmentSlotRow;
      };
      release_slot: {
        Args: { slot_id: string };
        Returns: AppointmentSlotRow;
      };
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
  };
};
