"use client";

import { getBool } from "@/api/TodoApi";
import { useEffect, useState } from "react";

type CheckboxProps = {
  checked: boolean;
  onChange?: (checked: boolean) => void;
};

export const Checkbox = ({ checked, onChange }: CheckboxProps) => {
  const [isChecked, setIsChecked] = useState(checked);
  
  useEffect(() => {
    setIsChecked(checked);
  }, [checked]);
  
  const handleClick = async () => {
    const newChecked = !isChecked; // инвертируем текущее состояние
    
    if (onChange) {
      onChange(newChecked);
    } else {
      try {
        const res = await getBool(newChecked);
        console.log('API response:', res.data);
        setIsChecked(res.data); // используем ответ из API
      } catch (error) {
        console.error('Error calling getBool:', error);
      }
    }
  };

  return (
    <input
      type="checkbox"
      checked={isChecked}
      onClick={handleClick}
      readOnly // ← важно! предотвращает стандартное поведение
    />
  );
};