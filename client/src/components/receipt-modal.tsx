import { useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PrintIcon, CheckIcon } from "@/components/icons";
import type { CartItem } from "@shared/schema";

interface ReceiptModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CartItem[];
  total: number;
  onConfirm: () => void;
}

export function ReceiptModal({
  open,
  onOpenChange,
  items,
  total,
  onConfirm,
}: ReceiptModalProps) {
  const receiptRef = useRef<HTMLDivElement>(null);
  const now = new Date();
  const dateStr = now.toLocaleDateString("pt-BR");
  const timeStr = now.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const handlePrint = (): Promise<void> => {
    return new Promise((resolve) => {
      if (receiptRef.current) {
        const printContent = receiptRef.current.innerHTML;
        const printWindow = window.open("", "_blank", "width=300,height=600");
        if (printWindow) {
          printWindow.document.write(`
            <!DOCTYPE html>
            <html>
              <head>
                <title>Ticket - KarbKing Tabacaria</title>
                <style>
                  @page { margin: 0; size: 80mm auto; }
                  body {
                    font-family: 'Courier New', monospace;
                    font-size: 12px;
                    line-height: 1.4;
                    padding: 10px;
                    margin: 0;
                    width: 80mm;
                    background: white;
                    color: black;
                  }
                  .receipt-header { text-align: center; margin-bottom: 15px; }
                  .receipt-title { font-size: 18px; font-weight: bold; margin-bottom: 5px; }
                  .receipt-date { font-size: 11px; color: #666; }
                  .receipt-divider { 
                    border-top: 1px dashed #333; 
                    margin: 10px 0; 
                  }
                  .receipt-item { 
                    display: flex; 
                    justify-content: space-between;
                    margin: 5px 0;
                  }
                  .receipt-item-name { flex: 1; }
                  .receipt-item-qty { width: 30px; text-align: center; }
                  .receipt-item-price { width: 60px; text-align: right; }
                  .receipt-total { 
                    font-size: 16px; 
                    font-weight: bold; 
                    text-align: right;
                    margin-top: 10px;
                  }
                  .receipt-footer { 
                    text-align: center; 
                    margin-top: 20px; 
                    font-size: 11px;
                  }
                </style>
              </head>
              <body>${printContent}</body>
            </html>
          `);
          printWindow.document.close();
          
          let resolved = false;
          const completeResolve = () => {
            if (!resolved) {
              resolved = true;
              resolve();
            }
          };
          
          printWindow.onafterprint = () => {
            printWindow.close();
            completeResolve();
          };
          
          printWindow.onload = () => {
            printWindow.focus();
            printWindow.print();
          };
          
          // Fallback if onload/onafterprint doesn't fire
          setTimeout(() => {
            if (!resolved) {
              printWindow.focus();
              printWindow.print();
              setTimeout(() => {
                try { printWindow.close(); } catch {}
                completeResolve();
              }, 1000);
            }
          }, 200);
        } else {
          resolve();
        }
      } else {
        resolve();
      }
    });
  };

  const handleConfirmWithPrint = async () => {
    try {
      await handlePrint();
    } finally {
      onConfirm();
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent 
        className="max-w-sm bg-background p-0" 
        onInteractOutside={(e) => e.preventDefault()} 
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader className="border-b border-border p-4">
          <DialogTitle className="flex items-center justify-between gap-2">
            <span>Ticket da Compra</span>
          </DialogTitle>
        </DialogHeader>

        <div
          ref={receiptRef}
          className="mx-4 my-2 rounded-lg bg-white p-4 text-black"
          data-testid="receipt-preview"
        >
          <div className="receipt-header text-center">
            <div className="receipt-title text-lg font-bold">
              KarbKing Tabacaria
            </div>
            <div className="receipt-date text-xs text-gray-600">
              {dateStr} - {timeStr}
            </div>
          </div>

          <div className="receipt-divider my-3 border-t border-dashed border-gray-400" />

          <div className="space-y-1.5 font-mono text-xs">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="receipt-item flex justify-between"
              >
                <span className="receipt-item-name flex-1 truncate pr-2">
                  {item.product.name}
                </span>
                <span className="receipt-item-qty w-8 text-center">
                  x{item.quantity}
                </span>
                <span className="receipt-item-price w-16 text-right font-medium">
                  R${(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="receipt-divider my-3 border-t border-dashed border-gray-400" />

          <div className="receipt-total flex justify-between font-mono text-base font-bold">
            <span>TOTAL:</span>
            <span data-testid="text-receipt-total">R$ {total.toFixed(2)}</span>
          </div>

          <div className="receipt-divider my-3 border-t border-dashed border-gray-400" />

          <div className="receipt-footer text-center text-xs text-gray-600">
            Obrigado pela preferência!
          </div>
        </div>

        <div className="flex gap-3 border-t border-border p-4">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onConfirm}
            data-testid="button-skip-print"
          >
            Sem Imprimir
          </Button>
          <Button
            className="flex-1 gap-2 bg-neon-green hover:bg-neon-green/90 text-black"
            onClick={handleConfirmWithPrint}
            data-testid="button-confirm-sale"
          >
            <PrintIcon className="h-4 w-4" />
            Imprimir Ticket
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
