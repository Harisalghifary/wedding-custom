import { useState } from "react";
import { motion } from "motion/react";
import { Gift, Copy, Check } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner@2.0.3";
import { useInView } from "./hooks/useInView";

export function EgiftSection() {
  const { ref, inView } = useInView();
  const [copiedBank, setCopiedBank] = useState<string | null>(null);

  const bankAccounts = [
    {
      bank: "BCA",
      accountNumber: "1234567890",
      accountName: "Seki Prasdhika",
    },
    {
      bank: "Mandiri",
      accountNumber: "0987654321",
      accountName: "Suci Kayla",
    },
  ];

  const copyToClipboard = (text: string, bankName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedBank(bankName);
    toast.success("Account number copied!");

    setTimeout(() => {
      setCopiedBank(null);
    }, 2000);
  };

  return (
    <section className="min-h-screen bg-[#F7F6F5] py-20 px-6 flex items-center">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-md mx-auto w-full"
      >
        <h2
          className="text-center text-black mb-4 text-4xl font-bold"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Wedding Gift
        </h2>

        <p
          className="text-center text-black/70 mb-12"
          style={{ fontFamily: "Inter, sans-serif", fontWeight: "light" }}
        >
          Your presence is the greatest gift, but if you wish to honor us with a
          gift, we would be grateful
        </p>

        <div className="space-y-4">
          {bankAccounts.map((account, index) => (
            <motion.div
              key={account.bank}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 + index * 0.2, duration: 0.6 }}
              className="bg-black/10 backdrop-blur-sm rounded-2xl p-6 border border-black/20"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <p
                    className="text-black mb-1"
                    style={{
                      fontFamily: "Playfair Display, serif",
                      fontSize: "1.25rem",
                    }}
                  >
                    {account.bank}
                  </p>
                  <p
                    className="text-black/70 mb-3"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.875rem",
                    }}
                  >
                    {account.accountName}
                  </p>
                  <div className="flex items-center gap-3">
                    <p
                      className="text-black font-mono"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "1.125rem",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {account.accountNumber}
                    </p>
                  </div>
                </div>
              </div>

              <Button
                onClick={() =>
                  copyToClipboard(account.accountNumber, account.bank)
                }
                className="w-full bg-[#495644] hover:bg-[#495644]/90 text-white flex items-center justify-center gap-2"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {copiedBank === account.bank ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Account Number
                  </>
                )}
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
