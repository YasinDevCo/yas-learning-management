"use client";
import Loading from "@/components/Loading";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetTransactionsQuery } from "@/state/api";
import { useUser } from "@clerk/nextjs";
import { useState } from "react";

const TeacherBilling = () => {
  const [paymentType, setPaymentType] = useState("all");
  const { user, isLoaded } = useUser();
  const { data: transactions, isLoading: isLoadingTransactions } =
    useGetTransactionsQuery(user?.id || "", {
      skip: !isLoaded || !user,
    });
  console.log(transactions);

  const filteredTransactions =
    transactions?.filter((transaction) => {
      const matchesPaymentType =
        paymentType === "all" || transaction.paymentProvider === paymentType;
      return matchesPaymentType;
    }) || [];

  if (!isLoaded) return <Loading />;
  if (!user)
    return <div>لطفا وارد شوید تا اطلاعات صورتحساب خود را مشاهده کنید.</div>;

  return (
    <div className="billing">
      <div className="billing__container">
        <h2 className="billing__title">تاریخچه پرداخت‌ها</h2>
        <div className="billing__filters">
          <Select value={paymentType} onValueChange={setPaymentType}>
            <SelectTrigger className="billing__select">
              <SelectValue placeholder="نوع پرداخت" />
            </SelectTrigger>

            <SelectContent className="billing__select-content text-white-50">
              <SelectItem value="all">همه</SelectItem>
              <SelectItem value="stripe">استریپ</SelectItem>
              <SelectItem value="paypal">پی‌پال</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="billing__grid">
          {isLoadingTransactions ? (
            <Loading />
          ) : (
            <Table className="billing__table">
              <TableHeader className="billing__table-header">
                <TableRow>
                  <TableHead className="billing__table-cell">ردیف</TableHead>
                  <TableHead className="billing__table-cell">
                    نوع پرداخت
                  </TableHead>
                  <TableHead className="billing__table-cell">مبلغ</TableHead>
                  <TableHead className="billing__table-cell">
                    تاریخ پرداخت
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="billing__table-body">
                {filteredTransactions.length === 0 ? (
                  <TableRow>
                    <TableHead
                      className="billing__table-cell text-center"
                      colSpan={4}
                    >
                      هیچ تراکنشی یافت نشد.
                    </TableHead>
                  </TableRow>
                ) : (
                  filteredTransactions.map((transaction, index) => (
                    <TableRow key={index} className="billing__table-row">
                      <TableHead className="billing__table-cell">
                        {index + 1}
                      </TableHead>
                      <TableHead className="billing__table-cell">
                        {transaction.paymentProvider}
                      </TableHead>
                      <TableHead className="billing__table-cell">
                        {transaction.amount}
                      </TableHead>
                      <TableHead className="billing__table-cell">
                        {new Date(transaction.dateTime).toLocaleDateString(
                          "fa-IR",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </TableHead>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherBilling;
