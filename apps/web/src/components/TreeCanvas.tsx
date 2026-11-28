import { useEffect, useRef } from 'preact/hooks';
import cytoscape from 'cytoscape';
import coseBilkent from 'cytoscape-cose-bilkent';
cytoscape.use(coseBilkent);

interface Props { branchId: string; initialGen?: number; }

export default function TreeCanvas({ branchId, initialGen = 5 }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<cytoscape.Core>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Mock data for now — replace with Supabase RPC later
    const mockNodes = [
      { id: '376', label: 'Imam Ali (as)', gen: 1, status: 'Verified', gender: 'Male', isImam: true },
      { id: '256', label: 'Hazrat Fatima (sa)', gen: 1, status: 'Verified', gender: 'Female', isImam: true },
      { id: '257', label: 'Imam Hussain (as)', gen: 2, status: 'Verified', gender: 'Male', isImam: true, father: '376', mother: '256' },
      { id: '844', label: 'Imam Hasan (as)', gen: 2, status: 'Verified', gender: 'Male', isImam: true, father: '376', mother: '256' },
      { id: '258', label: 'Imam Zain-ul-Abidin (as)', gen: 3, status: 'Verified', gender: 'Male', isImam: true, father: '257' },
      { id: '666', label: 'Imam Baqir (as)', gen: 4, status: 'Verified', gender: 'Male', isImam: true, father: '258' },
      { id: '721', label: 'Imam Jafar al-Sadiq (as)', gen: 5, status: 'Verified', gender: 'Male', isImam: true, father: '666' },
    ];

    const elements = mockNodes.map(n => ({
      data: { id: n.id, label: n.label, generation: n.gen, status: n.status, gender: n.gender, isImam: n.isImam }
    })).concat(
      mockNodes.filter(n => n.father).map(n => ({
        data: { source: n.father, target: n.id }
      }))
    );

    const cy = cytoscape({
      container: containerRef.current!,
      elements,
      style: [
        { selector: 'node', style: { 
          'label': 'data(label)', 'font-size': '11px', 'text-valign': 'bottom', 'text-margin-y': 18,
          'background-color': '#FAF9F7', 'border-width': 2, 'border-color': '#E0DCCC',
          'width': 110, 'height': 110, 'shape': 'round-rectangle', 'color': '#2C2C2C',
          'text-wrap': 'wrap', 'text-max-width': 100
        }},
        { selector: 'node[status="Verified"]', style: { 'border-color': '#2E7D32' }},
        { selector: 'node[isImam="true"]', style: { 'background-color': '#FEF7E0', 'border-color': '#C9A84C', 'border-width': 3 }},
        { selector: 'node[gender="Female"]', style: { 'shape': 'ellipse' }},
        { selector: 'edge', style: { 'width': 2, 'line-color': '#E0DCCC', 'target-arrow-shape': 'triangle', 'target-arrow-color': '#E0DCCC', 'curve-style': 'bezier' }},
        { selector: ':selected', style: { 'border-width': 3, 'border-color': '#8B6B4A', 'z-index': 999 }}
      ],
      layout: { name: 'cose-bilkent', idealEdgeLength: 120, nodeDimensionsIncludeLabels: true, animate: true, animationDuration: 500 },
      minZoom: 0.3, maxZoom: 2, zoom: 1,
      boxSelectionEnabled: true
    });

    cyRef.current = cy;

    cy.on('tap', 'node', (e) => {
      const node = e.target;
      window.location.href = `/person/${node.id()}`;
    });

    window.dispatchEvent(new CustomEvent('treeReady', { detail: { fit: () => cy.fit() } }));

    return () => cy.destroy();
  }, [branchId]);

  return <div ref={containerRef} class="w-full h-[600px] bg-surface rounded-xl border border-primary-100" />;
}
