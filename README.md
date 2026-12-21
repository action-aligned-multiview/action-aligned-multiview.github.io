# Action-Aligned Visual Conditioning and Feedback for Multi-View Manipulation

## Abstract

Multi-view observations provide complementary visual evidence for robot manipulation. This work uses predicted robot motion to select where to read visual features during action generation and when to acquire new observations during execution. The framework is evaluated on six RoboTwin 2.0 tasks and two real-world manipulation tasks on a KUAVO humanoid.

## Method

- **Trajectory-guided visual conditioning.** Intermediate flow estimates define candidate end-effector trajectories. Their projected locations guide local feature sampling across three camera views to refine the action prediction.
- **Event-driven execution.** Sustained predicted gripper-state transitions guide the choice of execution horizon. The robot executes the selected action prefix before acquiring new observations and replanning.

## Simulation results

Average success across six RoboTwin 2.0 tasks, with 50 matched trials per task and configuration.

| Configuration | Successful trials | Mean success rate |
| --- | ---: | ---: |
| π₀.₅ | 164 / 300 | 54.67% |
| π₀.₅ + PACE | 201 / 300 | 67.00% |
| Full framework | 217 / 300 | 72.33% |

The [three-block stacking](assets/simulation/stacking-case.mp4) and
[block handover](assets/simulation/handover-case.mp4) case studies compare
PACE and event-driven scheduling from the same initial scene and policy
checkpoint in each task. The project page also includes a successful rollout
for each of the six tasks from the scheduling diagnostic.

## Real-world demonstrations

- [Parcel sorting](assets/videos/parcel-sorting.mp4)
- [Small-part loading](assets/videos/small-part-loading.mp4)
