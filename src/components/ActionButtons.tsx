import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import "./../styles/training.css";

interface ActionButtonsProps {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

const ActionButtons = ({
  onView,
  onEdit,
  onDelete,
}: ActionButtonsProps) => {
  return (
    <div className="action-buttons">
      <button
        className="action-btn view-btn"
        onClick={onView}
        title="View"
      >
        <FaEye />
      </button>

      <button
        className="action-btn edit-btn"
        onClick={onEdit}
        title="Edit"
      >
        <FaEdit />
      </button>

      <button
        className="action-btn delete-btn"
        onClick={onDelete}
        title="Delete"
      >
        <FaTrash />
      </button>
    </div>
  );
};

export default ActionButtons;