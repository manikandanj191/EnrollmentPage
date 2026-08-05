import "./../styles/training.css";

interface StatusBadgeProps {
  status: "Completed" | "In Progress" | "Not Started";
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  let className = "";

  switch (status) {
    case "Completed":
      className = "status completed";
      break;

    case "In Progress":
      className = "status progress";
      break;

    case "Not Started":
      className = "status not-started";
      break;

    default:
      className = "status";
  }

  return <span className={className}>{status}</span>;
};

export default StatusBadge;