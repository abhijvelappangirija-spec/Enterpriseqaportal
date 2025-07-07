import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

type TestCaseResult = {
  testCaseId: number;
  testCaseName: string;
  testCaseResultId: number;
  result: "SUCCESS" | "FAILURE" | "RUNNING" | "QUEUED";
  isDataDrivenCase: boolean;
  iterationResults: null | unknown;
  testSuiteId: number;
  testSuiteName: string;
  testSuiteResultId: number;
  machineId: number;
  machineTitle: string;
  machineResultId: number;
};

export type TestCaseResultsArray = TestCaseResult[];

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const transformTestData = (data: TestCaseResultsArray) => {
  return data.map((item) => ({
    id: item.testCaseId,
    testcase: item.testCaseName,
    result: item.result,
    machine: item.machineTitle,
  }));
}

export const transformTestCaseResults = (data) =>{
  return data.map((item, index) => ({
    id: String(index + 1),
    testcase: item.testCaseName,
    result: item.result,
    machine: item.machineTitle,
    testcaseId: item.testCaseId,
    testCaseResultId: item.testCaseResultId,
    timestamp: "" // Not available, so keep empty
  }));
}
