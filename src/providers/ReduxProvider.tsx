"use client";

import { appStore } from "../redux/store";
import { Provider } from "react-redux";


const ReduxProvider = ({ children }: { children: React.ReactNode }) => {
    return <Provider store={appStore}>{children}</Provider>;
};

export default ReduxProvider;