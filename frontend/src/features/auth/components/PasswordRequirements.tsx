import { PASSWORD_REQUIREMENTS } from "../password-constants";
import { validatePassword } from "../password-validation";

import registerStyles from "./Register.module.scss";

interface Props {
  password: string;
}

export default function PasswordRequirements({ password }: Props) {
  const validation = validatePassword(password);

  return (
    <ul className={registerStyles["password-requirements"]}>
      {PASSWORD_REQUIREMENTS.map(({ key, label }) => (
        <li key={key} className={
            validation[key]
              ? registerStyles.valid
              : registerStyles.invalid
          }>
          <span>{validation[key] ? "✓" : "○"}</span>
          {label}
        </li>
      ))}
    </ul>
  );
}