import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import type { QuoteResult } from "@/lib/plans/types";

const styles = StyleSheet.create({
  page: {
    paddingTop: 30,
    paddingHorizontal: 40,
    paddingBottom: 30,
    backgroundColor: "#ffffff",
    fontSize: 9,
    color: "#000000",
    lineHeight: 1.2,
  },

  headerContainer: { marginBottom: 10, alignItems: "center" },
  headerTitle: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    color: "rgb(0, 0, 128)",
  },
  headerSub: { fontSize: 8, textAlign: "center", marginTop: 6 },

  titleContainer: {},
  mainTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "red",
    textAlign: "center",
    marginTop: -20,
    marginBottom: 10,
    textDecoration: "underline",
    textTransform: "uppercase",
  },
  subTitle: {
    fontSize: 10,
    textDecoration: "underline",
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  personalSection: { marginBottom: 10, borderWidth: 1, borderColor: "#000000" },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2,
  },
  infoFlex: { flexDirection: "row", width: "48%" },
  infoLabel: { fontSize: 9 },
  infoValue: { fontWeight: "bold", marginLeft: 6 },

  savingTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#ff0000",
    textDecoration: "underline",
    marginBottom: 8,
  },

  savingContent: { flexDirection: "row", width: "100%" },
  savingLeft: { width: "80%" },
  savingRight: { width: "20%", paddingLeft: 4 },

  savingRow: { height: 16, flexDirection: "row", alignItems: "center" },
  savingName: { width: "45%", fontSize: 10 },
  savingPercent: {
    width: "5%",
    fontSize: 10,
    fontWeight: "bold",
    textAlign: "center",
  },
  savingCode: { width: "10%", fontSize: 10, textAlign: "center" },
  savingOption: { width: "15%", fontSize: 10, textAlign: "center" },
  savingDesc: { width: "25%", fontSize: 10 },

  savingSimpleRow: { height: 18, flexDirection: "row", alignItems: "center" },
  savingSimpleName: { width: "60%", fontSize: 10 },

  amountBox: { width: "100%", borderWidth: 2, borderColor: "#000000" },
  amountRow: {
    height: 16,
    justifyContent: "center",
    alignItems: "flex-end",
    paddingRight: 4,
  },
  amountText: { fontSize: 10, textAlign: "right" },

  separateAmountRow: {
    height: 18,
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: "#000000",
    justifyContent: "center",
    alignItems: "flex-end",
  },
  separateAmountText: { fontSize: 10, textAlign: "right" },

  noteText: { fontSize: 8, marginBottom: 4 },
  subSectionHeader: {
    fontSize: 8.5,
    fontWeight: "bold",
    textTransform: "uppercase",
    marginTop: 4,
    marginBottom: 2,
  },

  tableRow: {
    flexDirection: "row",
    position: "relative",
    paddingVertical: 2,
    alignItems: "center",
  },
  colDesc: { width: "50%", marginLeft: 30 },
  colSubText: { width: "20%" },
  colValue: {
    width: "25%",
    position: "absolute",
    right: 0,
    textAlign: "right",
  },

  bulletItem: { flexDirection: "row", paddingVertical: 1.5, alignItems: "flex-start" },
  bulletIndex: { width: "5%", fontWeight: "bold" },
  bulletDesc: { width: "70%" },
  bulletValue: { width: "25%", textAlign: "right" },

  logoImage: {
    width: 30,
    height: 30,
    objectFit: "contain",
    position: "absolute",
    top: 20,
  },
});

type Props = {
  data: QuoteResult;
  /** Optional logo public URL, defaults to /state-logo.png */
  logoUrl?: string;
  areaCode?: string;
};

export function ProposalPDF({ data, logoUrl = "/state-logo.png", areaCode = "1078" }: Props) {
  const hasADB = data.riders.some((r) => r.code.toUpperCase() === "ADB");
  const hasAIB = data.riders.some((r) => r.code.toUpperCase() === "AIB");
  const hasFIB = data.riders.some((r) => r.code.toUpperCase() === "FIB");

  const fibPercentDisplay = hasFIB
    ? `${Math.round(data.fibPercentage * 100)}%`
    : "";

  const monthlyFIB = hasFIB
    ? Math.round(data.fibPercentage * data.sumInsured)
    : null;

  const fmt = (n: number) => n.toLocaleString();

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* HEADER */}
        <Image src={logoUrl} style={styles.logoImage} />
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>
            STATE LIFE INSURANCE CORP. OF PAKISTAN
          </Text>
          <Text style={styles.headerSub}>AREA CODE {areaCode}</Text>
        </View>

        {/* TITLE */}
        <View style={styles.titleContainer}>
          <Text style={styles.subTitle}>PROPOSAL</Text>
          <Text style={styles.mainTitle}>{data.plan.name}</Text>
        </View>

        {/* PERSONAL */}
        <View style={styles.personalSection}>
          <View style={styles.infoRow}>
            <View style={styles.infoFlex}>
              <Text style={styles.infoLabel}>Proposer&apos;s Name:</Text>
              <Text style={styles.infoValue}>{data.applicant.name}</Text>
            </View>
            <View style={styles.infoFlex}>
              <Text style={styles.infoLabel}>Age:</Text>
              <Text style={styles.infoValue}>{data.applicant.age} Years</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoFlex}>
              <Text style={styles.infoLabel}>Plan Code:</Text>
              <Text style={styles.infoValue}>{data.plan.code}</Text>
            </View>
            <View style={styles.infoFlex}>
              <Text style={styles.infoLabel}>Variant:</Text>
              <Text style={styles.infoValue}>{data.variant.displayName}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoFlex}>
              <Text style={styles.infoLabel}>Sum Insured:</Text>
              <Text style={styles.infoValue}>Rs. {fmt(data.sumInsured)}</Text>
            </View>
            <View style={styles.infoFlex}>
              <Text style={styles.infoLabel}>Term:</Text>
              <Text style={styles.infoValue}>{data.variant.termYears} Years</Text>
            </View>
          </View>
        </View>

        {/* COMPULSORY SAVING */}
        <Text style={styles.savingTitle}>COMPULSORY SAVING</Text>

        <View style={styles.savingContent}>
          <View style={styles.savingLeft}>
            <View style={styles.savingRow}>
              <Text style={styles.savingName}>Investment Amount (Saving)</Text>
              <Text style={styles.savingPercent}> </Text>
              <Text style={styles.savingCode}> </Text>
              <Text style={styles.savingOption}> </Text>
              <Text style={styles.savingDesc}> </Text>
            </View>

            {hasADB && (
              <View style={styles.savingRow}>
                <Text style={styles.savingName}>Accidental death benefits</Text>
                <Text style={styles.savingPercent}> </Text>
                <Text style={styles.savingCode}>(ADB)</Text>
                <Text style={styles.savingOption}>Optional</Text>
                <Text style={styles.savingDesc}>Non Refundable</Text>
              </View>
            )}

            {hasAIB && (
              <View style={styles.savingRow}>
                <Text style={styles.savingName}>Accidental indemnity benefits</Text>
                <Text style={styles.savingPercent}> </Text>
                <Text style={styles.savingCode}>(AIB)</Text>
                <Text style={styles.savingOption}>Optional</Text>
                <Text style={styles.savingDesc}>Non Refundable</Text>
              </View>
            )}

            {hasFIB && (
              <View style={styles.savingRow}>
                <Text style={styles.savingName}>Family income benefits</Text>
                <Text style={styles.savingPercent}>{fibPercentDisplay}</Text>
                <Text style={styles.savingCode}>(FIB)</Text>
                <Text style={styles.savingOption}>Optional</Text>
                <Text style={styles.savingDesc}>Special T. Bonus</Text>
              </View>
            )}

            <View style={styles.savingSimpleRow}>
              <Text style={styles.savingName}>Annual premium</Text>
              <Text style={styles.savingPercent}> </Text>
              <Text style={styles.savingCode}>(HLY)</Text>
              <Text style={styles.savingOption}>{fmt(data.hlyPremium)}</Text>
              <Text style={styles.savingDesc}> </Text>
            </View>

            <View style={styles.savingSimpleRow}>
              <Text style={styles.savingSimpleName}>Saving per month</Text>
            </View>

            <View style={styles.savingSimpleRow}>
              <Text style={styles.savingSimpleName}>Per day saving</Text>
            </View>
          </View>

          <View style={styles.savingRight}>
            <View style={styles.amountBox}>
              <View style={styles.amountRow}>
                <Text style={styles.amountText}>{fmt(data.investmentAmount)}</Text>
              </View>
              {hasADB && (
                <View style={styles.amountRow}>
                  <Text style={styles.amountText}>{fmt(data.adb)}</Text>
                </View>
              )}
              {hasAIB && (
                <View style={styles.amountRow}>
                  <Text style={styles.amountText}>{fmt(data.aib)}</Text>
                </View>
              )}
              {hasFIB && (
                <View style={styles.amountRow}>
                  <Text style={styles.amountText}>{fmt(data.fib)}</Text>
                </View>
              )}
            </View>

            <View style={styles.separateAmountRow}>
              <Text style={styles.separateAmountText}>{fmt(data.annualPremium)}</Text>
            </View>
            <View style={styles.separateAmountRow}>
              <Text style={styles.separateAmountText}>{fmt(data.monthlySaving)}</Text>
            </View>
            <View style={styles.separateAmountRow}>
              <Text style={styles.separateAmountText}>{fmt(data.dailySaving)}</Text>
            </View>
          </View>
        </View>

        {/* MATURITY */}
        <Text style={styles.savingTitle}>MATURITY WITH BONUS</Text>
        <Text style={styles.noteText}>
          The bonus rates may go up depending on future surplus because
          actuarial valuation is done every year and bonus rates announced.
        </Text>

        <View style={styles.tableRow}>
          <Text style={styles.colDesc}>
            Projected value based on last 43 years Experience Estd
          </Text>
          <Text style={styles.colSubText}>Rs.</Text>
          <Text style={[styles.colValue, { fontWeight: "bold" }]}>
            {fmt(Math.round(data.projectedBonus))}
          </Text>
        </View>

        {/* PROTECTION */}
        <Text style={styles.savingTitle}>PROTECTION</Text>
        <Text style={styles.subSectionHeader}>
          IF EXPIRED (God Forbid) EVEN AFTER PAYMENT OF SINGLE PREMIUM
        </Text>
        <Text style={styles.noteText}>Claim will be paid as following:</Text>

        <View style={{ marginLeft: 15 }}>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIndex}>a</Text>
            <Text style={styles.bulletDesc}>Natural Expiry</Text>
            <Text style={styles.bulletValue}>{fmt(data.sumInsured)}</Text>
          </View>

          <View style={styles.bulletItem}>
            <Text style={styles.bulletIndex}>b</Text>
            <Text style={styles.bulletDesc}>Accident Expiry</Text>
            <Text style={styles.bulletValue}>
              {data.sumInsured >= 10_000_000
                ? "18,000,000"
                : fmt(Math.round(data.sumInsured * 2))}
            </Text>
          </View>

          <View style={styles.bulletItem}>
            <Text style={styles.bulletIndex}>c</Text>
            <Text style={styles.bulletDesc}>Further premium will stop</Text>
            <Text style={styles.bulletValue}> </Text>
          </View>

          <View style={styles.bulletItem}>
            <Text style={styles.bulletIndex}>d</Text>
            <Text style={styles.bulletDesc}>
              Family Income Benefits will be started per month
            </Text>
            <Text style={styles.bulletValue}>
              {monthlyFIB != null ? fmt(monthlyFIB) : "-"}
            </Text>
          </View>
        </View>

        {/* AIB */}
        {hasAIB && (
          <>
            <Text
              style={{
                fontSize: 12,
                fontWeight: "bold",
                marginTop: 6,
                marginBottom: 8,
                textDecoration: "underline",
              }}
            >
              ACCIDENTAL INDEMNITY BENEFIT
            </Text>

            <View style={{ marginLeft: 15 }}>
              {[
                { k: "a", d: "Loss of two or more Limbs by amputation at or above wrist or Ankle.", v: fmt(data.sumInsured) },
                { k: "b", d: "Total and irrecoverable loss of all sight in both Eyes.", v: fmt(data.sumInsured) },
                { k: "c", d: "Total and irrecoverable loss of all sight in one Eye and loss of one Limb.", v: fmt(data.sumInsured) },
                { k: "d", d: "Loss of one Limb by amputation at or above wrist or Ankle.", v: fmt(Math.round(data.sumInsured / 2)) },
                { k: "e", d: "Total and irrecoverable loss of all sight in one Eye.", v: fmt(Math.round(data.sumInsured / 3)) },
                { k: "f", d: "Loss of Thumb and index finger of either hand by amputation.", v: fmt(Math.round(data.sumInsured / 4)) },
                { k: "g", d: "Temporary, total and continuous disability coverage per month", v: fmt(Math.round((data.sumInsured / 1000) * 20)) },
                { k: "h", d: "Partial disability and also performing their duties per month", v: fmt(Math.round(((data.sumInsured / 1000) * 20) / 4)) },
              ].map((row) => (
                <View key={row.k} style={styles.bulletItem}>
                  <Text style={styles.bulletIndex}>{row.k}</Text>
                  <Text style={styles.bulletDesc}>{row.d}</Text>
                  <Text style={styles.bulletValue}>{row.v}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* MAJOR SURGERY */}
        <Text
          style={{
            fontSize: 12,
            fontWeight: "bold",
            marginTop: 8,
            marginBottom: 8,
            textDecoration: "underline",
          }}
        >
          MAJOR SURGICAL BENEFIT
        </Text>

        <View style={styles.tableRow}>
          <Text style={[styles.colDesc, { width: "75%" }]}>
            After 5 year of run a policy holder can draw a loan (without
            Interest) in case of major surgery against dread diseases @ 50% of
            sum insured with the maximum limit of Rs.250000.
          </Text>
          <Text style={[styles.colValue, { width: "25%" }]}>Rs. 250,000</Text>
        </View>

        {/* LOAN */}
        <Text
          style={{
            fontSize: 12,
            fontWeight: "bold",
            marginTop: 8,
            marginBottom: 8,
            textDecoration: "underline",
          }}
        >
          LOAN FACILITIES
        </Text>
        <Text style={styles.noteText}>50% TO 80% of cash value after 3 year.</Text>
      </Page>
    </Document>
  );
}