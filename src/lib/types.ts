export type StepType = "plan" | "tool_call" | "tool_result" | "error" ;

// 理想中的完整轨迹（W9 之后真正用上，现在数据库还没这些列）
export interface Step {
    seq: number ;
    type: StepType ;
    toolName?: string ;
    payload: Record<string, unknown> ;
    tokensIn?: number ;
    durationInMs?: number ;
}

export interface StepRow {
  id: number;        // 数据库自动发的号
  seq: number;       // 第几步
  type: StepType;
  payload: string;   // ← 注意：库里是 TEXT，存的是字符串
}

export interface Session {
    id: string ;
    task: string ;
    mode: "fix" | "test" | "review" ;
    status: "running" | "done" | "aborted" ;
    steps: Step[] ;
}