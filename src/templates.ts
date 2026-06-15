/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const systemTemplates: { [key: string]: string } = {
  Machinery: `# HIGH-SPEED ROTARY MACHINE ASSEMBLY SPECIFICATIONS
- **System Name**: Rotary Cutter & Kinetic Spindle Subdivision
- **Operation Level**: 3500 RPM kinetic continuous rotation spindle. Dual-belt pulley coupling.
- **Power Rating**: 440V AC 3-Phase, 15kW pneumatic induction motor.
- **Operator Proximity**: Physical clearance limit is 0.8 meters during runtime operations. Operator manually feeds raw sheet rolls.
- **Current Safeguards**: 
  - Standard hinged protective acrylic panel cover, currently non-interlocked.
  - Manual physical latch hook.
  - Single red snap-action Emergency Stop Button located on main auxiliary console.
- **Components Listing**:
  - Primary induction spindle.
  - Steel-reinforced roll feed guides.
  - Pulley drivetrain.
  - Main pneumatic lock clamp.
- **Suspected Risks**: Belts are exposed when acrylic panels are open. Coasting spin down time is 45 seconds after hitting stop with high torque momentum.`,

  Electrical: `# MEDIUM-VOLTAGE TRANSFORMER ISOLATION STATION
- **System Name**: Distribution Substation Converter V-89
- **Operation Level**: Input voltage 4160V AC down-stepped to 480V AC 3-Phase.
- **Power Rating**: 750 kVA liquid-filled stepdown circuit.
- **Operator Proximity**: Insulated cabin clearance, but operators enter cage for regular calibration adjustments and phase testing.
- **Current Safeguards**: 
  - Substation perimeter chain link fence with padlock keys.
  - Grounding pole on side rails.
  - Non-contact thermal cameras.
- **Components Listing**:
  - Primary stepdown core coils.
  - 10,000uF capacitive discharge filtration bank.
  - Circuit vacuum isolation breaker.
- **Suspected Risks**: Thermal cameras detect overheating tardily. No lightning surge arrestors are grounded explicitly in drawing. Grounding pole lacks manual phase-verification indicators. High risk of arc-flash contact if capacitor discharge fails.`,

  Software: `# ROBOTIC LASER-CUTTING CONTROL SYSTEM firmware
- **System Name**: OptiCut Laser Controller Mod-G
- **Operation Level**: Firmware version 4.2.1 running on Cortex-M7 RTOS. Controls a 40W Class 4 CO2 cutting laser.
- **Power Rating**: 120V AC input, laser tube operating voltage 22kV DC.
- **Operator Proximity**: Fully enclosed gantry, but manual alignment toggle is possible via open door override control interface.
- **Current Safeguards**: 
  - Software-based proximity limits programmed in coordinate constraints.
  - Single software abort loop connected to a mechanical relay.
  - Gantry switch indicator LED.
- **Components Listing**:
  - Gantry stepper encoders.
  - Laser tube voltage trigger.
  - Micro-controller logic processor.
- **Suspected Risks**: Laser interlock gantry door micro-switches are mapped as GPIO pull-ups without hardware watchdog isolation. Single point of failure if software hang occurs: laser continues to pulse regardless of door status!`,

  Chemical: `# EXOTHERMIC PLYMERIZATION CHEMICAL REACTOR specs
- **System Name**: Reactor Vessel Alpha-9
- **Operation Level**: Continuous stirred tank reactor with jacketed cooling. Temperature 180°C, internal pressure 12 bar.
- **Power Rating**: Heating jacket thermal system 200kW, mixer motor 480V 7.5kW.
- **Operator Proximity**: Operators manage valves in adjacent utility vault, but take fluid sample taps manually twice per shift.
- **Current Safeguards**: 
  - Dual analog pressure relief bursting discs venting to atmosphere.
  - Jacket automatic emergency cooling valve.
  - Manual bypass lock valves.
- **Components Listing**:
  - jacked steel tank vessel.
  - Impeller mixer spindle assembly.
  - Polymer fluid discharge pump.
- **Suspected Risks**: Bursting discs are directed outward onto open roof walkways. No containment scrubbers on exhaust lines. Temperature thermocouple is single-channel with slow thermowell thermal latency response.`,

  Civil: `# PHYSICAL SCAFFOLDING & CRANE LAYOUT SYSTEM
- **System Name**: Multi-tier Construction Structural Scaffolding & Hoist Station
- **Operation Level**: 80-meter high modular tubular steel frames with a 1.2-ton lateral rope hoist crane.
- **Power Rating**: Scaffolding physical frame limits, hoist crane operates on 208V AC 3-Phase crane line.
- **Operator Proximity**: Multiple iron-workers operating across active open-floor platforms.
- **Current Safeguards**: 
  - Standard toe-boards and mid-rails.
  - Safety harness tie-off anchor points.
  - Crane load limit sensors.
- **Components Listing**:
  - Tubular steel cross braces.
  - Scaffold plank boards.
  - Tension tie anchor bolts.
  - Crane load hook.
- **Suspected Risks**: Anchor tie points are bolted onto curing lowstrength concrete. Edge guards are missing at lift transit nodes. Hoist crane cable displays localized 4% strand wear under standard visual testing rules.`,

  General: `# INDUSTRIAL TRANSPORT CONVEYOR SYSTEM
- **System Name**: Logistics Cargo Transit Link-12
- **Operation Level**: Continuous belt logistics transiting 25kg boxes at 1.8 m/s speed.
- **Power Rating**: 480V AC, 3kW drive gear motor.
- **Operator Proximity**: Warehouse workers stand alongside conveyor line to manually sort packing tags.
- **Current Safeguards**: 
  - Emergency pull-cord wire running alongside belt panel.
  - High friction drive roll guards.
- **Components Listing**:
  - Polycarbonate conveyor belt tension sheet.
  - Main gearbox pulley motor.
  - Tag optical barcode camera.
- **Suspected Risks**: Conveyor transition rollers have pinch-point gaps larger than standard fingers. Emergency pull-cord cable exhibits 3.5 inches of tension sag, requiring physical activation travel that may delay shutoff.`
};
