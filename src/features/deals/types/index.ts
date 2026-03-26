export type Card = {
  id: number;
  title: string;
  description: string;
  category?: string;
  status?: string;
  responsiblePerson?: {
    name: string;
    avatar?: string;
  };
  source?: string;
  modifiedDate?: string;
  email?: string;
  phone?: string;
  count?: number;
};

export type DealCardProps = {
  card: Card;
  onEdit: (card: Card) => void;
  onDelete: (id: number) => void;
  isEditing: boolean;
  editData: Card | null;
  onSave: () => void;
  onCancel: () => void;
  onEditDataChange: (field: string, value: string) => void;
};
