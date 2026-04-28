import React from "react";
import { useRouteError } from "react-router-dom";

const Error = () => {
    const error = useRouteError();
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-4xl font-bold text-red-600">
                OOPS! Something Went Wrong...
            </h1>
            <h2 className="mt-4 text-lg text-gray-800">
                {error?.status}: {error?.statusText}
            </h2>
        </div>
    );
};

export default Error;
