import { Input } from "./input"

export const Form = () => {
  return (
    <div className="grid gap-6">
      <Input label="CARDHOLDER NAME" placeholder="e.g Jane Appleseed" />
      <Input label="CARD NUMBER" placeholder="e.g 1234 4325 5421 4633" />
      <div className="flex items-center gap-2">
        <div className="flex flex-col gap-1 w-1/2">
          <label htmlFor="" className="text-body mb-1">
            EXP. DATE (MM/YY)
          </label>
          <div className="flex items-center justify-between gap-2">
            <Input placeholder="MM" />
            <Input placeholder="YY" />
          </div>
        </div>
        <Input
          label="CVC"
          placeholder="e.g 123"
          containerStyle="flex flex-col gap-1 w-1/2"
        />
      </div>
      <button className="bg-purple-950 text-white w-full py-2 rounded-md">
        Confirm
      </button>
    </div>
  );
};
