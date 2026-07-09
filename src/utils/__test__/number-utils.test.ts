import { formatCurrency } from "../number-utils"

describe("Number Utils", () => {
    
    it("formatCurrency should format number to currency", () => {
      const result = formatCurrency(100);
      expect(result).toBe("100.00")
    })

    it("formatCurrency should format number to currency with decimal", () => {
      const result = formatCurrency(100.5);
      expect(result).toBe("100.50")
    });

})