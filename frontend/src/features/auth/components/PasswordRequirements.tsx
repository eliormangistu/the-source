import { PASSWORD_REQUIREMENTS } from "../password-constants";
import { validatePassword } from "../password-validation";

interface Props {
  password: string;
}

export default function PasswordRequirements({ password }: Props) {
  const validation = validatePassword(password);

  return (
    <ul className="password-requirements">
      {PASSWORD_REQUIREMENTS.map(({ key, label }) => (
        <li key={key} className={validation[key] ? "valid" : "invalid"}>
          <span>{validation[key] ? "✓" : "○"}</span>
          {label}
        </li>
      ))}
    </ul>
  );
}