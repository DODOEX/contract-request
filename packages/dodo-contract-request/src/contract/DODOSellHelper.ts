import { defaultAbiCoder, concat, hexlify } from '@dodoex/contract-request';

import { contractRequests } from '../contractRequests';

export function getDODOSellHelperContractAddressByChainId(chainId: number) {
    const contractAddressObject = {"1":"0x4B6a1Cd109ff15b9A4203e2a47d6Aa0BcA16F2F6","10":"0xd7beEbb53879dF47b5CcA32B3680E70C13f093a0","56":"0x1876f6D4Bd6aDCDaf546441Bc70044504B8E135a","137":"0x7c102baf6CaA422782a41048D74cde216AA94806","143":"0xB95eD7E958E196688984951F41Ac2888F4B10aB9","173":"0x3a64Ec3606FF7310E8fAd6FcC008e39705fB496d","177":"0xa672BeB656f3cEAF33222bc4805aac71142344FD","196":"0xE903ec5B1703abbe4FFCCCA10e2f86105eb33B8e","988":"0xf7D1da9490addDc1Afad6df4508f57F9DC5eBe1a","1672":"0x883f76D071B387Ade44E6899A6CF94f66AaDCE90","1689":"0xa672BeB656f3cEAF33222bc4805aac71142344FD","2201":"0xB95eD7E958E196688984951F41Ac2888F4B10aB9","2390":"0x0376076C9D1c7DCb899DC5Db96Cec0492Bd375b7","2818":"0xa672BeB656f3cEAF33222bc4805aac71142344FD","4153":"0xf7A57DeadcFa3030Ddbf9E1ad371DB3148BC7cB6","7000":"0xC975769aB5Ef947CB82535ca6607B0683a355195","7001":"0x8D21588553F75C1065BC666d0D16fC0E4547E275","8453":"0x7c102baf6CaA422782a41048D74cde216AA94806","10143":"0xf7f3E253508289Ec46FdabBbb8c5c21d4c9b4EF1","10169":"0x8eA40e8Da3ae64Bad5E77a5f7DB346499F543baC","42161":"0xd7beEbb53879dF47b5CcA32B3680E70C13f093a0","43111":"0xa672BeB656f3cEAF33222bc4805aac71142344FD","43114":"0xd7beEbb53879dF47b5CcA32B3680E70C13f093a0","47763":"0xa672BeB656f3cEAF33222bc4805aac71142344FD","48900":"0xE903ec5B1703abbe4FFCCCA10e2f86105eb33B8e","53456":"0x3a64Ec3606FF7310E8fAd6FcC008e39705fB496d","59144":"0xf5Ec1a19e1570bDf0A3AaA6585274f27027270b1","80084":"0x0376076C9D1c7DCb899DC5Db96Cec0492Bd375b7","80094":"0xa672BeB656f3cEAF33222bc4805aac71142344FD","98864":"0x1bE661D780631d8CAB4DEafB71CFC3dD071ae3f2","98866":"0x3a64Ec3606FF7310E8fAd6FcC008e39705fB496d","167000":"0xa672BeB656f3cEAF33222bc4805aac71142344FD","200901":"0x4c39197bFa2B754bfA8B147552Ff13BA2493A2e2","421614":"0x9D917815A6Fe5983ab2B256e36016B74A405CECA","534352":"0x8eA40e8Da3ae64Bad5E77a5f7DB346499F543baC","543210":"0x02FB3aD33F6EdC357C4B631eb9aFE76E96B91Db7","688688":"0x27D4236CF46842E5eC1A21C585654F07B00932a1","688689":"0xc5bd32e57bA1861E6493FB452008F0D9361bA48a","11155111":"0xa1609A1fa7DC16c025feA194c02b2822441b8c10","11155931":"0x39eA8d4dA68f6da17E5b50946ebcEAd6d01ED2D2","1313161554":"0x72d220cE168C4f361dD4deE5D826a01AD8598f6C"};
    const result = contractAddressObject[String(chainId) as keyof typeof contractAddressObject];
    return result
}

/**
 * fetch querySellBaseToken
 * @param {number} chainId - number
 * @param {string} dodo - address
 * @param {number} amount - uint256
 * @returns {bigint} __output0 - uint256
 */
export function fetchDODOSellHelperQuerySellBaseToken(chainId: number, dodo: string, amount: number): Promise<bigint> {
  const __to = getDODOSellHelperContractAddressByChainId(chainId);

  const __encodeData = defaultAbiCoder.encode(["address","uint256"], [dodo,amount]);
  const __data = hexlify(concat(['0xef4a83f8', __encodeData]));
  return contractRequests.batchCall<bigint>(chainId, __to, __data, [{"internalType":"uint256","name":"","type":"uint256"}])
}
export function getFetchDODOSellHelperQuerySellBaseTokenQueryOptions(chainId: number | undefined, dodo: string | undefined, amount: number | undefined) {
  return {
    queryKey: ['contract-request', 'fetchDODOSellHelperQuerySellBaseToken', chainId, dodo, amount],
    enabled: chainId !== undefined && chainId !== null && dodo !== undefined && dodo !== null && amount !== undefined && amount !== null, 
    queryFn: () => {
        return fetchDODOSellHelperQuerySellBaseToken(chainId as number,dodo as string,amount as number);
    }
  }
}

/**
 * fetch querySellQuoteToken
 * @param {number} chainId - number
 * @param {string} dodo - address
 * @param {number} amount - uint256
 * @returns {bigint} __output0 - uint256
 */
export function fetchDODOSellHelperQuerySellQuoteToken(chainId: number, dodo: string, amount: number): Promise<bigint> {
  const __to = getDODOSellHelperContractAddressByChainId(chainId);

  const __encodeData = defaultAbiCoder.encode(["address","uint256"], [dodo,amount]);
  const __data = hexlify(concat(['0xca19ebd9', __encodeData]));
  return contractRequests.batchCall<bigint>(chainId, __to, __data, [{"internalType":"uint256","name":"","type":"uint256"}])
}
export function getFetchDODOSellHelperQuerySellQuoteTokenQueryOptions(chainId: number | undefined, dodo: string | undefined, amount: number | undefined) {
  return {
    queryKey: ['contract-request', 'fetchDODOSellHelperQuerySellQuoteToken', chainId, dodo, amount],
    enabled: chainId !== undefined && chainId !== null && dodo !== undefined && dodo !== null && amount !== undefined && amount !== null, 
    queryFn: () => {
        return fetchDODOSellHelperQuerySellQuoteToken(chainId as number,dodo as string,amount as number);
    }
  }
}