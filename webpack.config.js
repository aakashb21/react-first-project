import ModuleFederationPlugin from 'webpack/lib/container/ModuleFederationPlugin.js';

export default {
    mode: 'development',
    entry: './src/App.jsx', // Entry point of the application
    devServer: {
        port: 5173, // Port for the application
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'reactFirstProject', // Name of the application
            filename: 'remoteEntry.js', // Entry file
            exposes: {
                './CartCheckout': './src/components/CartCheckout/CartCheckout.jsx', // Expose components
            },
            shared: {
                react: { singleton: true, eager: true },
                'react-dom': { singleton: true, eager: true },
            },
        }),
    ],
};