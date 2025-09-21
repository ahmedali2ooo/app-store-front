"use client";
import React, { useState } from "react";
import { useFormField } from "./ui/form";

const DynamicForm = () => {
  const { control, handleSubmit, setValue, watch } = useFormField();
  const [fields, setFields] = useState([]);

  const onSubmit = () => {
    console.log("submitted");
  };

  const handleAddFields = () => {
    setFields((prevField) => [...prevField, { name: "", type: "", value: "" }]);
  };

  const handleFieldChange = (index, field, value) => {
    const updatedFields = [...fields];
    updatedFields[index][field] = value;
    setFields(updatedFields);
  };

  const getFieldComponent = (type, field, index) => {
    switch (type) {
      case "text":
        return (
          <Input
            value={field.value}
            onChange={(e) => handleFieldChange(index, "value", e.target.value)}
          />
        );
      case "number":
        return (
          <Input
            type="number"
            value={field.value}
            onChange={(e) => handleFieldChange(index, "value", e.target.value)}
          />
        );
      case "textarea":
        return (
          <Textarea
            value={field.value}
            onChange={(e) => handleFieldChange(index, "value", e.target.value)}
          />
        );
      case "select":
        return (
          <Select
            value={field.value}
            onChange={(e) => handleFieldChange(index, "value", e.target.value)}
          >
            <option value="">Select an option</option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
          </Select>
        );
      default:
        return null;
    }
  };
  return (
    <div className="container">
      <Form control={control} onSubmit={handleSubmit(onSubmit)}>
        <div>
          <h3>Create Dynamic Fields</h3>

          {/* Button to add new dynamic fields */}
          <Button type="button" onClick={handleAddFields}>
            Add Field
          </Button>

          {fields.map((field, index) => (
            <div key={index} className="field-container">
              <FormField
                control={control}
                name={`dynamicFields[${index}].name`}
              >
                {({ field: nameField }) => (
                  <FormItem>
                    <FormLabel>Field Name</FormLabel>
                    <FormControl>
                      <Input
                        {...nameField}
                        value={field.name}
                        onChange={(e) =>
                          handleFieldChange(index, "name", e.target.value)
                        }
                        placeholder="Field Name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              </FormField>

              <FormField
                control={control}
                name={`dynamicFields[${index}].type`}
              >
                {({ field: typeField }) => (
                  <FormItem>
                    <FormLabel>Field Type</FormLabel>
                    <FormControl>
                      <Select
                        {...typeField}
                        value={field.type}
                        onChange={(e) =>
                          handleFieldChange(index, "type", e.target.value)
                        }
                      >
                        <option value="">Select Field Type</option>
                        <option value="text">Text</option>
                        <option value="number">Number</option>
                        <option value="textarea">Textarea</option>
                        <option value="select">Select</option>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              </FormField>

              {/* Render the dynamic field based on the selected type */}
              {field.type && (
                <div className="field-input">
                  {getFieldComponent(field.type, field, index)}
                </div>
              )}
            </div>
          ))}

          {/* Submit Button */}
          <Button type="submit">Submit</Button>
        </div>
      </Form>
    </div>
  );
};

export default DynamicForm;
