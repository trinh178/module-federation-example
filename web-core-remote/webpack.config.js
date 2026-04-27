const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
    mode: "development",

    entry: "./src/index.tsx",

    output: {
        path: path.resolve(__dirname, "dist"),
        filename: "bundle.js",
        clean: true,
    },

    devServer: {
        static: "./dist",
        port: 3000,
        open: true,
        hot: true,
    },

    resolve: {
        extensions: [".ts", ".tsx", ".js", ".jsx"],
        alias: {
            "@": path.resolve(__dirname, "src"),
        },
    },

    module: {
        rules: [
            {
                test: /\.(ts|tsx)$/,
                use: "ts-loader",
                exclude: /node_modules/,
            },
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader", "postcss-loader"],
            },
        ],
    },
    plugins: [
        // new ModuleFederationPlugin({
        //     name: "web_core_remote",
        //     filename: "remoteEntry.js",
        //     exposes: {
        //         "./app": "./src/app/index.ts",
        //     },
        // }),

        new HtmlWebpackPlugin({
            template: "./index.html",
        }),
    ],
};