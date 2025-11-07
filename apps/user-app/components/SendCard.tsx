"use client";
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Center } from "@repo/ui/center";
import { TextInput } from "@repo/ui/textinput";
import { useState } from "react";
import { p2pTransfer } from "../app/lib/actions/p2pTransfer";
import toast from "react-hot-toast";

export function SendCard() {
  const [number, setNumber] = useState("");
  const [amount, setAmount] = useState("");

  const handleSend = async () => {
    if (!number || !amount) {
      toast.error("Please enter both number and amount!");
      return;
    }

    try {
      toast.loading("Processing your transfer...");
      await p2pTransfer(number, Number(amount) * 100);
      toast.dismiss();
      toast.success(`₹${amount} sent successfully to ${number}! 🎉`);
      setNumber("");
      setAmount("");
    } catch (error) {
      toast.dismiss();
      toast.error("Transaction failed. Please try again.");
      console.error(error);
    }
  };

  return (
    <div
      className="h-[90vh] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: "url('/assets/p2p.png')",
      }}
    >
      <Center>
        <div className="bg-white/80 backdrop-blur-md shadow-lg border border-blue-100 rounded-2xl p-4">
          <Card title="Send">
            <div className="min-w-72 pt-2">
              <TextInput
                placeholder="Number"
                label="Number"
                value={number}
                onChange={(value) => setNumber(value)}
              />
              <TextInput
                placeholder="Amount"
                label="Amount"
                value={amount}
                onChange={(value) => setAmount(value)}
              />
              <div className="pt-4 flex justify-center">
                <Button onClick={handleSend}>Send</Button>
              </div>
            </div>
          </Card>
        </div>
      </Center>
    </div>
  );
}
