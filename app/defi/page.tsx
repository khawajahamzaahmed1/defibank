"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Coins, ArrowUpDown, Percent, Target } from "lucide-react"

export default function DeFiPage() {
  const [stakeAmount, setStakeAmount] = useState("")
  const [lendAmount, setLendAmount] = useState("")
  const [borrowAmount, setBorrowAmount] = useState("")

  const stakingPools = [
    { name: "Ethereum 2.0", symbol: "ETH", apy: "5.2%", tvl: "$2.1B", risk: "Low", minStake: "0.1 ETH" },
    { name: "Chainlink", symbol: "LINK", apy: "8.7%", tvl: "$450M", risk: "Medium", minStake: "10 LINK" },
    { name: "Compound", symbol: "COMP", apy: "12.3%", tvl: "$180M", risk: "High", minStake: "1 COMP" },
    { name: "Uniswap", symbol: "UNI", apy: "15.6%", tvl: "$320M", risk: "High", minStake: "5 UNI" },
  ]

  const lendingPools = [
    { asset: "USDC", supplyApy: "4.2%", borrowApy: "6.8%", utilization: 75, supplied: "$1.2M", borrowed: "$900K" },
    { asset: "ETH", supplyApy: "3.8%", borrowApy: "5.5%", utilization: 68, supplied: "$2.1M", borrowed: "$1.4M" },
    { asset: "BTC", supplyApy: "2.9%", borrowApy: "4.2%", utilization: 45, supplied: "$800K", borrowed: "$360K" },
    { asset: "DAI", supplyApy: "4.5%", borrowApy: "7.1%", utilization: 82, supplied: "$950K", borrowed: "$779K" },
  ]

  const userPositions = [
    { type: "Staking", asset: "ETH", amount: "2.5 ETH", value: "Rs 337,500", rewards: "+0.025 ETH", apy: "5.2%" },
    { type: "Lending", asset: "USDC", amount: "5,000 USDC", value: "Rs 250,000", rewards: "+210 USDC", apy: "4.2%" },
    { type: "LP Token", asset: "ETH-USDC", amount: "1.2 LP", value: "Rs 162,000", rewards: "+48.6 UNI", apy: "15.6%" },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">DeFi Hub</h1>
        <p className="text-gray-600 mt-2">Stake, lend, borrow, and earn yield on your crypto assets</p>
      </div>

      {/* DeFi Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Staked</CardTitle>
            <Coins className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rs 337,500</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+5.2%</span> APY
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Lent</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rs 250,000</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+4.2%</span> APY
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">LP Rewards</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rs 162,000</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+15.6%</span> APY
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rewards</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rs 12,930</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* DeFi Operations */}
        <Card>
          <CardHeader>
            <CardTitle>DeFi Operations</CardTitle>
            <CardDescription>Stake, lend, and manage your DeFi positions</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="stake" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="stake">Stake</TabsTrigger>
                <TabsTrigger value="lend">Lend</TabsTrigger>
                <TabsTrigger value="borrow">Borrow</TabsTrigger>
              </TabsList>

              <TabsContent value="stake" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="stake-amount">Amount to Stake</Label>
                  <Input
                    id="stake-amount"
                    type="number"
                    placeholder="0.00 ETH"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(e.target.value)}
                  />
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span>Estimated APY:</span>
                    <span className="font-medium text-green-600">5.2%</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span>Lock Period:</span>
                    <span>Flexible</span>
                  </div>
                </div>
                <Button className="w-full">
                  <Coins className="mr-2 h-4 w-4" />
                  Stake ETH
                </Button>
              </TabsContent>

              <TabsContent value="lend" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="lend-amount">Amount to Lend</Label>
                  <Input
                    id="lend-amount"
                    type="number"
                    placeholder="0.00 USDC"
                    value={lendAmount}
                    onChange={(e) => setLendAmount(e.target.value)}
                  />
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span>Supply APY:</span>
                    <span className="font-medium text-green-600">4.2%</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span>Collateral Factor:</span>
                    <span>80%</span>
                  </div>
                </div>
                <Button className="w-full">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Supply USDC
                </Button>
              </TabsContent>

              <TabsContent value="borrow" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="borrow-amount">Amount to Borrow</Label>
                  <Input
                    id="borrow-amount"
                    type="number"
                    placeholder="0.00 DAI"
                    value={borrowAmount}
                    onChange={(e) => setBorrowAmount(e.target.value)}
                  />
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span>Borrow APY:</span>
                    <span className="font-medium text-red-600">7.1%</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span>Health Factor:</span>
                    <span className="text-green-600">2.45</span>
                  </div>
                </div>
                <Button className="w-full" variant="outline">
                  <ArrowUpDown className="mr-2 h-4 w-4" />
                  Borrow DAI
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Your Positions */}
        <Card>
          <CardHeader>
            <CardTitle>Your Positions</CardTitle>
            <CardDescription>Active DeFi positions and earnings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userPositions.map((position, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{position.type}</Badge>
                      <span className="font-medium">{position.asset}</span>
                    </div>
                    <span className="text-sm text-green-600">{position.apy}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{position.amount}</span>
                    <span>{position.value}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-500">Rewards:</span>
                    <span className="text-green-600">{position.rewards}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Staking Pools */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Available Staking Pools</CardTitle>
          <CardDescription>Earn rewards by staking your crypto assets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stakingPools.map((pool, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-medium">{pool.name}</h4>
                    <p className="text-sm text-gray-600">{pool.symbol}</p>
                  </div>
                  <Badge
                    variant={pool.risk === "Low" ? "default" : pool.risk === "Medium" ? "secondary" : "destructive"}
                  >
                    {pool.risk} Risk
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>APY:</span>
                    <span className="font-medium text-green-600">{pool.apy}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>TVL:</span>
                    <span>{pool.tvl}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Min Stake:</span>
                    <span>{pool.minStake}</span>
                  </div>
                </div>
                <Button className="w-full mt-3" size="sm">
                  Stake {pool.symbol}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Lending Markets */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Lending Markets</CardTitle>
          <CardDescription>Supply assets to earn interest or borrow against collateral</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {lendingPools.map((pool, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium">{pool.asset}</h4>
                  <div className="flex space-x-2">
                    <Button size="sm">Supply</Button>
                    <Button size="sm" variant="outline">
                      Borrow
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Supply APY</p>
                    <p className="font-medium text-green-600">{pool.supplyApy}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Borrow APY</p>
                    <p className="font-medium text-red-600">{pool.borrowApy}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Utilization</span>
                    <span>{pool.utilization}%</span>
                  </div>
                  <Progress value={pool.utilization} className="h-2" />
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-600 mt-2">
                  <div>Supplied: {pool.supplied}</div>
                  <div>Borrowed: {pool.borrowed}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
