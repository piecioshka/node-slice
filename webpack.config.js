"use strict";

const path = require("path");

module.exports = {
    mode: "development",
    devtool: "source-map",

    entry: "./src/index.ts",

    output: {
        library: "Slice",
        libraryTarget: "umd",
        path: path.join(__dirname, "dist"),
        globalObject: 'this',
        clean: true,
    },

    module: {
        rules: [
            {
                test: /\.json$/,
                loader: "json-loader",
            },
            {
                test: /\.ts$/,
                use: [
                    {
                        loader: "ts-loader",
                    },
                ],
            },
        ],
    },
};
