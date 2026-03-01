'use strict';

require('@nomiclabs/hardhat-waffle');

/**
 * @type import('hardhat/config').HardhatUserConfig
 */
module.exports = {
  solidity: "0.8.0",
  networks: {
    bscTestnet: {
      url: 'https://data-seed-prebsc-1-s1.binance.org:8545/',
      accounts: { mnemonic: 'YOUR_MNEMONIC_HERE' },
    },
    bscMainnet: {
      url: 'https://bsc-dataseed.binance.org/',
      accounts: { mnemonic: 'YOUR_MNEMONIC_HERE' },
    },
  },
};