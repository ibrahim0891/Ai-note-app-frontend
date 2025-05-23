import { Input, Spinner, Typography } from "@material-tailwind/react";



export const FormInput = ({ type, label, value, onChange }) => (
    <Input
        type={type}
        label={label}
        value={value}
        onChange={onChange}
        className="focus:border-blue-500"
    />
);

export const LoadingMessage = ({ message, useSpinner }) => (
    <div className="p-3 flex items-center gap-3 bg-blue-50 rounded-lg">
        {useSpinner && <Spinner className="h-4 w-4" />}
        <Typography className="text-blue-900">{message}</Typography>
    </div>
);

export const ErrorMessage = ({ error }) => (
    error && (
        <Typography variant="small" color="red" className="bg-red-50 p-2 rounded">
            {error}
        </Typography>
    )
);
