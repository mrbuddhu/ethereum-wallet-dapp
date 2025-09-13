# Ethereum Wallet DApp

A modern, responsive Ethereum wallet interface built with React and Web3.js. This decentralized application (DApp) allows users to connect their MetaMask wallet, view their ETH balance, send and receive Ethereum transactions.

## Features

- 🔗 **MetaMask Integration** - Connect your existing MetaMask wallet
- 💰 **Balance Display** - View your current ETH balance in real-time
- 📤 **Send ETH** - Send Ethereum to any address with transaction confirmation
- 📥 **Receive ETH** - Display your wallet address and QR code for receiving funds
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- ⚡ **Real-time Updates** - Balance updates automatically after transactions

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## Tech Stack

- **Frontend**: React 19, JavaScript ES6+
- **Blockchain**: Web3.js, Ethereum
- **Styling**: CSS3 with modern gradients and animations
- **Wallet Integration**: MetaMask browser extension
- **Build Tool**: Create React App

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MetaMask browser extension
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ethereum-wallet-dapp.git
cd ethereum-wallet-dapp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

5. Navigate to `/wallet` or click "Wallet" in the navigation menu

6. Connect your MetaMask wallet to start using the application

## Usage

1. **Connect Wallet**: Click "Connect MetaMask" to link your wallet
2. **View Balance**: Your ETH balance will be displayed automatically
3. **Send ETH**: Enter recipient address and amount, then confirm the transaction
4. **Receive ETH**: Share your wallet address or QR code with others

## Project Structure

```
src/
├── pages/
│   └── wallet/           # Main wallet functionality
│       ├── index.js      # Wallet component with Web3 integration
│       └── index.css     # Modern styling and responsive design
├── components/
│   └── header/           # Navigation with wallet link
└── App.js               # Router configuration
```

## Key Features Implemented

- ✅ MetaMask wallet connection
- ✅ Real-time ETH balance display
- ✅ Send ETH transactions with confirmation
- ✅ Receive ETH address display
- ✅ Error handling and user feedback
- ✅ Responsive mobile-first design
- ✅ Modern UI with smooth animations

## Contributing

This is a portfolio project demonstrating blockchain development skills. Feel free to fork and enhance!

## License

This project is open source and available under the [MIT License](LICENSE).
