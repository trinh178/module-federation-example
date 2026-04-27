const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
    mode: "development",
    entry: "./src/index.ts",
    devServer: {
        port: 3001,
    },
    resolve: {
        extensions: [".ts", ".js"],
    },
    module: {
        rules: [
            {
                test: /\.ts$/,
                use: "ts-loader",
                exclude: /node_modules/,
            },
        ],
    },
    plugins: [
        new ModuleFederationPlugin({
            name: "web_core_remote",
            filename: "remoteEntry.js",
            exposes: {
                "./app": "./src/app/index.ts",
            },
        }),
        new HtmlWebpackPlugin({
            template: "./index.html",
        }),
    ],
};