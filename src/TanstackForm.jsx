import React from 'react';
import { FieldApi, useForm } from "@tanstack/react-form";

function TanstackForm() {

    const { Field, handleSubmit } = useForm({
        defaultValues: {
            name: "",
            age: 0,
            email: ""
        },
        onSubmit: (data) => {
            const { value, meta, formApi } = data;
            console.log(value)
        }
    });

    return (
        <div>
            <h2>React Tanstack Form</h2>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                }}
            >
                <Field 
                    name='name'
                    validators={{
                        onChange: ({value}) => value.length < 3 ? 'Name should be greater than 3 letters.': undefined
                    }}
                > 
                    {(field) => {
                            console.log(field.values)
                            return (
                                <>
                                    <input placeholder='name' type="text" value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} />
                                    { field.state?.meta?.errors && <span>{field.state.meta.errors.join(", ")}</span> } 
                                </>
                            )
                        }
                    }
                </Field>
                <Field name='age'
                    validators={{
                        onChange: ({value, fieldApi}) => {
                            console.log(value, fieldApi.form.getFieldValue("name"))
                        }
                    }}
                >
                    {
                        (field) => {
                            return (
                                <>
                                    <input placeholder='age' type="number" value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} />
                                </>
                            )
                        }
                    }
                </Field>
                <Field name="email">
                    {
                        (field) => {
                            return (
                                <>
                                    <input placeholder='email' type="email" value={field.state.value} onChange={(e) => field.handleChange(e.target.value)} />
                                </>
                            )
                        }
                    }
                </Field>
                
                <input type="submit" value="submit" />

            </form>
        </div>
    )
}

export default TanstackForm
