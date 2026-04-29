import React from 'react';

interface FormInputProps {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  isTextarea?: boolean;
  accept?: string;  
}

const ContactForm = ({ currentMode }) => {
    throw new Error("STUB");
};

const FormInput: React.FC<FormInputProps> = ({ label, name, placeholder, type = "text", isTextarea = false, accept }) => { throw new Error("STUB"); };

export default ContactForm;