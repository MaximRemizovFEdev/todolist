"use client";

import { getBool } from "@/api/TodoApi";
import { memo, useEffect, useState } from "react";
import { CheckedIcon } from "./CheckedIcon";
import { UncheckedIcon } from "./UncheckedIcon";

type CheckboxProps = {
  id: number;
  value: boolean;
};

export const Checkbox = memo(({ id, value }: CheckboxProps) => {
  const [isChecked, setIsChecked] = useState(value);

  useEffect(() => {
    setIsChecked(value);
  }, [value]);

  const handleCheck = async (): Promise<void> => {
    try {
      const res = await getBool(isChecked).then(res => res.value); // по приколу на серве инвертрую
      setIsChecked(res);
    } catch (error) {
      console.error('Error calling getBool:', error);
    }
  };

  return (
    <div role="checkbox" onClick={handleCheck}>
      {isChecked ? <CheckedIcon /> : <UncheckedIcon />}
    </div>
  );
});