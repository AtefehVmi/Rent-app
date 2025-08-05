type Props = {
  Icon: React.ComponentType;
  name: string;
  security: string;
  securityClassName: string;
  value: string;
  nameAttr: string;
  checked: boolean;
  onChange: (value: string) => void;
  onSelect: () => void;
};

const FactorAuthCard: React.FC<Props> = ({
  Icon,
  name,
  security,
  securityClassName,
  value,
  nameAttr,
  checked,
  onChange,
  onSelect,
}) => {
  return (
    <label
      className={`border-2 rounded-lg flex items-center justify-between px-4 py-3.75 cursor-pointer transition ${
        checked ? "border-accent-100" : "border-primary-50"
      }`}
      onClick={() => {
        onChange(value);
        onSelect();
      }}
    >
      <div className="flex items-center gap-2">
        <Icon />
        <div>
          <p className="text-sm font-medium text-gray-1100">{name}</p>
          <p className={`text-xs ${securityClassName}`}>{security}</p>
        </div>
      </div>
      <input
        className="h-4 w-4 accent-accent-100"
        type="radio"
        name={nameAttr}
        value={value}
        checked={checked}
      />
    </label>
  );
};

export default FactorAuthCard;
