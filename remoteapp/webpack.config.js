const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
    mode: "development",
    entry: "./src/math.ts",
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
            name: "mathApp",
            filename: "remoteEntry.js",
            exposes: {
                "./math": "./src/math.ts",
            },
        }),
        new HtmlWebpackPlugin({
            template: "./index.html",
        }),
    ],
};